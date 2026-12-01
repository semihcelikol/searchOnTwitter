const STORAGE_KEY = "showMoreApps";

for (const element of document.querySelectorAll("[data-i18n]")) {
    element.textContent = browser.i18n.getMessage(element.dataset.i18n);
}
document.title = browser.i18n.getMessage("extName");
document.documentElement.lang = browser.i18n.getMessage("@@ui_locale").replace("_", "-");

const moreApps = document.getElementById("more-apps");
const checkbox = document.getElementById("show-more-apps");

// Hidden unless the user turns it on.
checkbox.checked = localStorage.getItem(STORAGE_KEY) === "1";
moreApps.hidden = !checkbox.checked;

checkbox.addEventListener("change", () => {
    moreApps.hidden = !checkbox.checked;
    if (checkbox.checked) {
        localStorage.setItem(STORAGE_KEY, "1");
    } else {
        localStorage.removeItem(STORAGE_KEY);
    }
});
