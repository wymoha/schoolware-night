const toggle = document.getElementById("toggle");
const state = document.getElementById("state");

const show = (on) => {
  toggle.checked = on;
  state.textContent = on ? "On" : "Off, original page";
};

chrome.storage.local.get({ enabled: true }, ({ enabled }) => show(enabled));

toggle.addEventListener("change", () => {
  chrome.storage.local.set({ enabled: toggle.checked });
  show(toggle.checked);
});
