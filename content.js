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


const placeNowLine = () => {
  const hours = document.querySelectorAll(".uren .uur");
  const todayHeader = document.querySelector("#x-column-container .day-column.is-vandaag");
  const existing = document.querySelector(".swr-now");
  if (hours.length < 2 || !todayHeader) {
    if (existing) existing.remove();
    return;
  }
  const columns = [...document.querySelectorAll("#x-column-container .day-column")];
  const index = columns.indexOf(todayHeader);
  const firstContainer = document.querySelector(".day-container");
  const containers = firstContainer
    ? [...firstContainer.parentElement.children].filter((el) => el.classList.contains("day-container"))
    : [];
  const target = containers[index];
  const startHour = parseInt(hours[0].querySelector(".hour-name")?.textContent, 10);
  if (!target || Number.isNaN(startHour)) {
    if (existing) existing.remove();
    return;
  }
  const firstTop = hours[0].getBoundingClientRect().top;
  const hourHeight = hours[1].getBoundingClientRect().top - firstTop;
  const now = new Date();
  const offset = (now.getHours() + now.getMinutes() / 60 - startHour) * hourHeight;
  const lastHour = startHour + hours.length;
  if (hourHeight <= 0 || offset < 0 || now.getHours() >= lastHour) {
    if (existing) existing.remove();
    return;
  }
  let line = existing;
  if (!line || line.parentElement !== target) {
    if (line) line.remove();
    line = document.createElement("div");
    line.className = "swr-now";
    line.setAttribute("aria-hidden", "true");
    target.appendChild(line);
  }
  const base = line.offsetParent || document.documentElement;
  const baseRect = base.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();
  const top = `${Math.round(firstTop + offset - baseRect.top + base.scrollTop)}px`;
  const left = `${Math.round(targetRect.left - baseRect.left + base.scrollLeft)}px`;
  const width = `${Math.max(0, Math.round(targetRect.width - 4))}px`;
  if (line.style.top !== top) line.style.top = top;
  if (line.style.left !== left) line.style.left = left;
  if (line.style.width !== width) line.style.width = width;
};

let queued = false;
const observer = new MutationObserver(() => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    placeNowLine();
  });
});

const startNowLine = () => {
  observer.observe(document.body, { childList: true, subtree: true });
  placeNowLine();
  setInterval(placeNowLine, 60000);
};

if (document.body) {
  startNowLine();
} else {
  document.addEventListener("DOMContentLoaded", startNowLine, { once: true });
}
