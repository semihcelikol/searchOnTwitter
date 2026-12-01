const MENU_ID = "searchOnTwitter";
const SEARCH_URL = "https://x.com/search";

chrome.runtime.onInstalled.addListener(createMenu);
// Also refresh on startup so the title follows the browser language.
chrome.runtime.onStartup.addListener(createMenu);
chrome.contextMenus.onClicked.addListener(searchSelection);

async function createMenu() {
    // Remove first: creating an existing id again raises an error.
    await chrome.contextMenus.removeAll();
    chrome.contextMenus.create({
        id: MENU_ID,
        title: chrome.i18n.getMessage("menuTitle"),
        contexts: ["selection"]
    });
}

function buildSearchUrl(text) {
    // Encode the text, otherwise characters such as # and & break the query.
    return `${SEARCH_URL}?q=${encodeURIComponent(text)}&src=typed_query`;
}

function searchSelection(info, tab) {
    if (info.menuItemId !== MENU_ID) {
        return;
    }
    const text = (info.selectionText ?? "").trim();
    if (!text) {
        return;
    }

    const options = { url: buildSearchUrl(text) };
    // Open next to the current tab when there is one.
    if (tab?.index >= 0) {
        options.index = tab.index + 1;
    }
    chrome.tabs.create(options);
}
