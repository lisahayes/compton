/* Compton Leak Repair Pros: navigation drawer and FAQ accordion. No inline handlers. */
(function () {
  "use strict";
  var BP = 768;
  var html = document.documentElement;
  var toggle = document.getElementById("mob-toggle");
  var drawer = document.getElementById("mob-drawer");
  var overlay = document.getElementById("mob-overlay");
  var closeBtn = document.getElementById("drawer-close");

  function openDrawer() {
    if (!drawer) { return; }
    drawer.hidden = false; overlay.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    html.style.overflow = "hidden";
    if (closeBtn) { closeBtn.focus(); }
  }
  function closeDrawer() {
    if (!drawer || drawer.hidden) { return; }
    drawer.hidden = true; overlay.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    html.style.overflow = "";
    toggle.focus();
  }
  if (toggle) { toggle.addEventListener("click", openDrawer); }
  if (closeBtn) { closeBtn.addEventListener("click", closeDrawer); }
  if (overlay) { overlay.addEventListener("click", closeDrawer); }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeDrawer(); }
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > BP) { closeDrawer(); }
  });

  var items = document.querySelectorAll(".faq-item");
  for (var i = 0; i < items.length; i++) {
    (function (item) {
      var btn = item.querySelector(".faq-btn");
      if (!btn) { return; }
      btn.addEventListener("click", function () {
        var open = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    })(items[i]);
  }
})();
