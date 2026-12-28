(function () {
  "use strict";

  function syncCheckboxLabels(checkbox) {
    var expanded = checkbox.checked ? "true" : "false";
    document.querySelectorAll('label[role="button"][for="' + checkbox.id + '"]').forEach(function (label) {
      label.setAttribute("aria-expanded", expanded);
    });
  }

  function setupCheckboxLabels() {
    var seen = {};
    document.querySelectorAll('label[role="button"][for]').forEach(function (label) {
      var checkbox = document.getElementById(label.getAttribute("for"));
      if (!checkbox || checkbox.type !== "checkbox") return;

      // Enter/Space activates the label like a real button
      label.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
          event.preventDefault();
          label.click();
        }
      });

      if (!seen[checkbox.id]) {
        seen[checkbox.id] = true;
        checkbox.addEventListener("change", function () {
          syncCheckboxLabels(checkbox);
        });
        syncCheckboxLabels(checkbox);
      }
    });
  }

  function focusMobileMenuOpener() {
    var opener = document.querySelector('label[role="button"][for="mobile-menu-toggle"]');
    if (opener) opener.focus();
  }

  // A dialog takes focus when it opens and gives it back when it closes. Escape
  // already hands it back below; this covers the open and the close button.
  function setupMobileMenuFocus() {
    var toggle = document.getElementById("mobile-menu-toggle");
    var dialog = document.getElementById("mobile-menu-dialog");
    if (!toggle || !dialog) return;
    var closeButton = dialog.querySelector('label[role="button"][for="mobile-menu-toggle"]');

    // The dialog transitions its visibility, so in the frame where the checkbox
    // changes it is still hidden, and focusing inside a hidden subtree does
    // nothing. Retry for at most 30 frames, and stop once the menu is closed:
    // a fade that reverses stays visible, so a late call would steal the focus
    // back from the opener.
    function focusCloseButton(attempts) {
      if (!toggle.checked) return;
      closeButton.focus();
      if (document.activeElement !== closeButton && attempts < 30) {
        requestAnimationFrame(function () {
          focusCloseButton(attempts + 1);
        });
      }
    }

    toggle.addEventListener("change", function () {
      if (!toggle.checked) {
        focusMobileMenuOpener();
      } else if (closeButton) {
        focusCloseButton(0);
      }
    });
  }

  function setupMobileMenuEscape() {
    var toggle = document.getElementById("mobile-menu-toggle");
    if (!toggle) return;
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.checked) {
        toggle.checked = false;
        syncCheckboxLabels(toggle);
        focusMobileMenuOpener();
      }
    });
  }

  function setupMobileMenuOutsideClick() {
    var toggle = document.getElementById("mobile-menu-toggle");
    var dialog = document.getElementById("mobile-menu-dialog");
    if (!toggle || !dialog) return;
    document.addEventListener("click", function (event) {
      if (!toggle.checked || event.target === toggle) return;
      if (dialog.contains(event.target)) return;
      if (event.target.closest('label[for="mobile-menu-toggle"]')) return;
      toggle.checked = false;
      syncCheckboxLabels(toggle);
    });
  }

  function setupDesktopDropdowns() {
    document.querySelectorAll(".nested-menu").forEach(function (menu) {
      var trigger = menu.querySelector("[aria-expanded]");
      if (!trigger) return;
      var setExpanded = function (expanded) {
        trigger.setAttribute("aria-expanded", expanded ? "true" : "false");
      };
      // The CSS opens the menu on hover and on focus. This attribute keeps it closed after Escape
      var setDismissed = function (dismissed) {
        menu.toggleAttribute("data-dismissed", dismissed);
        setExpanded(!dismissed);
      };
      menu.addEventListener("mouseenter", function () {
        setDismissed(false);
      });
      menu.addEventListener("mouseleave", function () {
        // The CSS keeps the menu open while focus is inside it
        if (menu.contains(document.activeElement)) return;
        menu.removeAttribute("data-dismissed");
        setExpanded(false);
      });
      menu.addEventListener("focusin", function (event) {
        // Focus that Escape moved to the trigger, or that comes back with the window, must not reopen the menu
        var moved = !event.relatedTarget || menu.contains(event.relatedTarget);
        if (menu.hasAttribute("data-dismissed") && event.target === trigger && moved) return;
        setDismissed(false);
      });
      menu.addEventListener("focusout", function (event) {
        if (menu.contains(event.relatedTarget)) return;
        // The window lost focus, not the element
        if (document.activeElement === event.target) return;
        // The pointer alone must not reopen a dismissed menu that it is still on
        if (!menu.matches(":hover")) menu.removeAttribute("data-dismissed");
        setExpanded(false);
      });
      trigger.addEventListener("click", function () {
        setDismissed(false);
      });
      // A trigger without a URL is a link without href: Enter does not click it
      trigger.addEventListener("keydown", function (event) {
        if (event.key === "Enter") setDismissed(false);
      });
      // On the document: with only the pointer on the menu, focus is somewhere else
      document.addEventListener("keydown", function (event) {
        if (event.key !== "Escape") return;
        var hasFocus = menu.contains(document.activeElement);
        if (!hasFocus && !menu.matches(":hover")) return;
        setDismissed(true);
        if (hasFocus) trigger.focus();
      });
    });
  }

  function init() {
    setupCheckboxLabels();
    setupMobileMenuFocus();
    setupMobileMenuEscape();
    setupMobileMenuOutsideClick();
    setupDesktopDropdowns();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
