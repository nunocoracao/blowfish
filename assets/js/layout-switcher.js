(function () {
  "use strict";

  function initLayoutSwitcher() {
    document.querySelectorAll("[data-layout-switcher]").forEach(function (lab) {
      var buttons = Array.prototype.slice.call(lab.querySelectorAll("[data-layout-switcher-button]"));
      var panels = lab.querySelectorAll("[data-layout-switcher-panel]");

      var activate = function (layout, focusTab) {
        buttons.forEach(function (button) {
          var active = button.dataset.layoutSwitcherButton === layout;
          button.setAttribute("aria-selected", String(active));
          button.setAttribute("tabindex", active ? "0" : "-1");
          if (active && focusTab) button.focus();
        });
        panels.forEach(function (panel) {
          panel.hidden = panel.dataset.layoutSwitcherPanel !== layout;
        });
        // Sections that the selected layout's preview already includes.
        document.querySelectorAll("[data-layout-switcher-hide]").forEach(function (section) {
          section.hidden = section.dataset.layoutSwitcherHide === layout;
        });
      };

      buttons.forEach(function (button, index) {
        button.addEventListener("click", function () {
          // Layouts differ in height: keep the pressed button where it was.
          var top = button.getBoundingClientRect().top;
          activate(button.dataset.layoutSwitcherButton, false);
          window.scrollBy({ top: button.getBoundingClientRect().top - top, behavior: "instant" });
        });
        button.addEventListener("keydown", function (event) {
          var target = null;
          if (event.key === "ArrowRight") {
            target = buttons[(index + 1) % buttons.length];
          } else if (event.key === "ArrowLeft") {
            target = buttons[(index - 1 + buttons.length) % buttons.length];
          } else if (event.key === "Home") {
            target = buttons[0];
          } else if (event.key === "End") {
            target = buttons[buttons.length - 1];
          }
          if (target) {
            event.preventDefault();
            activate(target.dataset.layoutSwitcherButton, true);
          }
        });
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLayoutSwitcher);
  } else {
    initLayoutSwitcher();
  }
})();
