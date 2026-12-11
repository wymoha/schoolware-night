const root = document.documentElement;
let enabled = true;

const isRapport = () => /rapport/i.test(location.pathname + location.hash);

const apply = () => {
  root.classList.toggle("swr-on", enabled && !isRapport());
};

apply();

chrome.storage.local.get({ enabled: true }, (data) => {
  enabled = data.enabled;
  apply();
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.enabled) {
    enabled = changes.enabled.newValue !== false;
    apply();
  }
});

window.addEventListener("hashchange", apply);
window.addEventListener("popstate", apply);

