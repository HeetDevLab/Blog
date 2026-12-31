/* HeetDevLab shared theme behaviour — same toggle as main site
   (data-theme + prefers-color-scheme), plus persistence so the choice
   carries across WebTools/Blog pages on the same origin. */
(function () {
  "use strict";
  var root = document.documentElement;
  function isDark() {
    var t = root.dataset.theme;
    return t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  try {
    var saved = localStorage.getItem("heetdevlab-theme");
    if (saved === "light" || saved === "dark") root.dataset.theme = saved;
  } catch (e) {}

  var bar = document.createElement("div");
  bar.id = "progress"; bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? h.scrollTop / max : 0) + ")";
  }
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var btn = document.createElement("button");
  btn.className = "theme-btn"; btn.id = "themeBtn"; btn.type = "button";
  btn.setAttribute("aria-label", "Switch between light and dark theme");
  btn.innerHTML =
    '<span class="star" style="top:8px;left:10px"></span><span class="star" style="top:20px;left:16px"></span><span class="star" style="top:13px;left:5px"></span>' +
    '<span class="knob">' +
    '<svg class="sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5 5l1.7 1.7M17.3 17.3 19 19M19 5l-1.7 1.7M6.7 17.3 5 19"/></svg>' +
    '<svg class="moon" width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 1 0 11 11Z"/></svg>' +
    "</span>";
  function sync() {
    btn.classList.toggle("is-dark", isDark());
    btn.setAttribute("aria-pressed", isDark() ? "true" : "false");
  }
  btn.addEventListener("click", function () {
    root.classList.add("theming");
    root.dataset.theme = isDark() ? "light" : "dark";
    try { localStorage.setItem("heetdevlab-theme", root.dataset.theme); } catch (e) {}
    sync();
    setTimeout(function () { root.classList.remove("theming"); }, 720);
  });
  var host = document.querySelector(".nav-wrap,.nav-container");
  if (host) {
    var burger = host.querySelector(".hamburger,.menu-toggle");
    if (burger) host.insertBefore(btn, burger); else host.appendChild(btn);
  }
  sync();
})();
