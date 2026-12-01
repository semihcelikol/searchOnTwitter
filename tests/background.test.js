const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function load(target) {
    const listeners = {};
    const calls = { created: [], tabs: [] };
    const event = (name) => ({ addListener: (fn) => { listeners[name] = fn; } });
    const api = {
        runtime: { onInstalled: event("installed"), onStartup: event("startup") },
        contextMenus: {
            onClicked: event("clicked"),
            removeAll: async () => { calls.created.length = 0; },
            create: (item) => calls.created.push(item)
        },
        i18n: { getMessage: (key) => key },
        tabs: { create: (options) => calls.tabs.push(options) }
    };
    const file = path.join(__dirname, "..", target, "background.js");
    const name = target === "firefox" ? "browser" : "chrome";
    vm.runInNewContext(fs.readFileSync(file, "utf8"), { [name]: api });
    return { listeners, calls };
}

for (const target of ["firefox", "chrome"]) {
    for (const text of ["C# & .NET", "#アニメ", "Q&A", "a+b", "50% off", "東京 天気", "?q=1", "😀"]) {
        test(`${target}: searches exactly ${text}`, () => {
            const { listeners, calls } = load(target);
            listeners.clicked({ menuItemId: "searchOnTwitter", selectionText: ` ${text}\n` }, { index: 3 });
            const url = new URL(calls.tabs[0].url);
            assert.equal(url.origin + url.pathname, "https://x.com/search");
            assert.equal(url.searchParams.get("q"), text);
            assert.equal(url.hash, "");
            assert.equal(calls.tabs[0].index, 4);
        });
    }

    test(`${target}: ignores empty selections and other menu items`, () => {
        const { listeners, calls } = load(target);
        listeners.clicked({ menuItemId: "searchOnTwitter", selectionText: "  " }, { index: 0 });
        listeners.clicked({ menuItemId: "searchOnTwitter" }, { index: 0 });
        listeners.clicked({ menuItemId: "other", selectionText: "text" }, { index: 0 });
        assert.equal(calls.tabs.length, 0);
    });

    test(`${target}: works without a tab`, () => {
        const { listeners, calls } = load(target);
        listeners.clicked({ menuItemId: "searchOnTwitter", selectionText: "text" });
        assert.equal("index" in calls.tabs[0], false);
    });

    test(`${target}: install and startup leave a single menu item`, async () => {
        const { listeners, calls } = load(target);
        await listeners.installed();
        await listeners.startup();
        assert.equal(calls.created.length, 1);
    });

    test(`${target}: every locale has the same keys`, () => {
        const root = path.join(__dirname, "..", target, "_locales");
        const read = (l) => JSON.parse(fs.readFileSync(path.join(root, l, "messages.json"), "utf8"));
        const keys = Object.keys(read("en")).sort();
        for (const locale of fs.readdirSync(root)) {
            assert.deepEqual(Object.keys(read(locale)).sort(), keys, locale);
        }
    });
}

for (const target of ["firefox", "chrome"]) {
    test(`${target}: options page texts exist and links use https`, () => {
        const root = path.join(__dirname, "..", target);
        const html = fs.readFileSync(path.join(root, "options.html"), "utf8");
        const messages = JSON.parse(fs.readFileSync(path.join(root, "_locales/en/messages.json"), "utf8"));
        for (const [, key] of html.matchAll(/data-i18n="([^"]+)"/g)) {
            assert.ok(messages[key], key);
        }
        for (const [, href] of html.matchAll(/<a href="([^"]+)"/g)) {
            assert.match(href, /^https:\/\//);
        }
    });
}
