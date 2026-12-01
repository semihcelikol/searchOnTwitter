<p align="center">
  <img src="docs/images/banner.png" alt="Search on X (Twitter): select, right-click, search" width="100%">
</p>

<p align="center">
  <a href="https://addons.mozilla.org/firefox/addon/search-onn-twitter/"><img src="https://img.shields.io/amo/v/search-onn-twitter?label=Firefox&logo=firefoxbrowser&logoColor=white&color=1668e3" alt="Firefox version"></a>
  <a href="https://addons.mozilla.org/firefox/addon/search-onn-twitter/"><img src="https://img.shields.io/amo/users/search-onn-twitter?label=Firefox%20users&color=1668e3" alt="Firefox users"></a>
  <a href="https://chromewebstore.google.com/detail/search-on-xtwitter/mihmopdlghfjdliamoanpcncgmhphhap"><img src="https://img.shields.io/chrome-web-store/v/mihmopdlghfjdliamoanpcncgmhphhap?label=Chrome&logo=googlechrome&logoColor=white&color=1668e3" alt="Chrome version"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-1668e3" alt="MIT license"></a>
</p>

A small browser extension that searches the text you select on X (Twitter).

## Install

| Browser | Link |
| --- | --- |
| Firefox | [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/search-onn-twitter/) |
| Chrome | [Chrome Web Store](https://chromewebstore.google.com/detail/search-on-xtwitter/mihmopdlghfjdliamoanpcncgmhphhap) |

## How it works

1. Select text on any page.
2. Right-click the selection.
3. Choose **Search on X (Twitter)**. The results open in a new tab next to the current one.

<p align="center">
  <img src="docs/images/en-1.png" alt="Selected text with the Search on X (Twitter) menu item" width="80%">
</p>

| Searches exactly what you select | Small and open source |
| --- | --- |
| ![Hashtags, symbols and other languages are searched as selected](docs/images/en-2.png) | ![One permission, no analytics, MIT license](docs/images/en-3.png) |

The images are illustrations; the menu looks slightly different in each browser and system.

## Privacy

- The only permission is `contextMenus`.
- The extension has no analytics, ads or trackers and collects no data. The settings page only remembers, in your browser, whether you turned on the list of other extensions and apps.
- The selected text is sent to x.com only when you click the menu item. X may require you to sign in.

## Settings

The settings page shows how to use the extension. It can also list other extensions and apps by the developer; this is off by default. Nothing is promoted on the pages you visit.

## Languages

English, 日本語, Türkçe and Español. To add one, see [CONTRIBUTING.md](CONTRIBUTING.md).

## Development

The Firefox and Chrome versions are maintained separately in [`firefox/`](firefox) and [`chrome/`](chrome). There is no build step.

**Firefox:** open `about:debugging#/runtime/this-firefox`, choose **Load Temporary Add-on** and pick `firefox/manifest.json`.

**Chrome:** open `chrome://extensions`, turn on **Developer mode**, choose **Load unpacked** and pick `chrome/`.

```bash
node --test tests/*.test.js                    # tests
npx web-ext@8 lint --source-dir firefox        # Firefox lint
./scripts/package.sh                           # store packages in dist/
./scripts/screenshots.sh                       # regenerate images (needs Chrome)
```

## Contributing

Issues and pull requests are welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md).

## Other projects

**Browser extensions**

| Extension | What it does | Get it |
| --- | --- | --- |
| **YTNoRecs** | Hides the recommendations at the end of YouTube videos | [Firefox](https://addons.mozilla.org/firefox/addon/block-youtube-recommendations/) · [Chrome](https://chromewebstore.google.com/detail/papfeejadllcmmgndfjcjhcplmldcdpc) |
| **Simple Character Counter** | Counts the characters in selected text | [Firefox](https://addons.mozilla.org/firefox/addon/simple-character-counter/) |
| **D365 F&O Show Table Browser** | Opens SysTableBrowser for any table | [Firefox](https://addons.mozilla.org/firefox/addon/d365-show-table-browser/) · [Chrome](https://chromewebstore.google.com/detail/figcljfgdlbihegdcckegeakgbgdeiil) |

**Mobile apps**

| App | What it does | Get it |
| --- | --- | --- |
| **Bookcase** | Track the books you read and want to read | [Google Play](https://play.google.com/store/apps/details?id=com.semihcelikol.bookstrackerapp) · [App Store](https://apps.apple.com/app/id6748308999) |
| **FiSe** | Track the films and series you watch | [Google Play](https://play.google.com/store/apps/details?id=com.semihcelikol.TvSeriesTracker) · [App Store](https://apps.apple.com/app/id6744242882) |
| **Moonkick** | One-finger arcade game: kick a ball to the moon | [Google Play](https://play.google.com/store/apps/details?id=com.semihcelikol.moonkick) |
| **PatchTLDR** | 30-second summaries of game patch notes | [Web](https://patchtldr.com/) · [Google Play](https://play.google.com/store/apps/details?id=com.patchtldr.app) · [App Store](https://apps.apple.com/app/id6785915025) |

**Developer tools**

| Tool | What it does | Get it |
| --- | --- | --- |
| **Dynamics 365 F&O Code Generator** | Generates SysOperation code in Visual Studio 2022 | [VS Marketplace](https://marketplace.visualstudio.com/items?itemName=devsemihc.d365-code-generator) |

See everything in the [portfolio](https://portfolio.semihcelikol.com/).

## Support

If the extension is useful to you, you can [buy me a coffee](https://www.buymeacoffee.com/semihc).

## License

[MIT](LICENSE). This project is not affiliated with X Corp.
