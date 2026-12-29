const appStoreURL = "https://apps.apple.com/app/id6847374999";
// Switch only after the listing is public. The HTML remains usable without JS.
const released = false;
const storeLabels = { ko: "App Store에서 받기", en: "Download on the App Store" };

if (released) {
  const button = document.querySelector("[data-release-button]");
  const status = document.querySelector("[data-release-status]");
  const label = storeLabels[document.documentElement.lang];
  if (button && label) {
    button.href = appStoreURL;
    button.textContent = label;
    if (status) status.hidden = true;
  }
}
