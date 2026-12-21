// Count fixed actions in our own access log. Never delay navigation.
document.addEventListener("click", (event) => {
  const link = event.target.closest?.("a[data-action]");
  if (!link || event.defaultPrevented || navigator.doNotTrack === "1" || navigator.globalPrivacyControl) return;
  const action = link.dataset.action;
  if (!["signup", "apps", "setup", "starter", "pro"].includes(action)) return;
  fetch("/action.txt?" + action, {
    credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", keepalive: true
  }).catch(() => {});
});
