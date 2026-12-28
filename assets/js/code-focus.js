// Hugo puts tabindex="0" on every code block, so that the arrow keys can scroll
// long lines. Blocks that fit have nothing to scroll: take them out of the tab
// order, and put them back when they get too narrow. A block in a closed tab
// has no size yet and is checked when it is shown.
(function () {
  function update(scroller, block) {
    if (!scroller.clientWidth) return;
    if (scroller.scrollWidth > scroller.clientWidth || scroller.scrollHeight > scroller.clientHeight) {
      block.setAttribute("tabindex", "0");
    } else if (block !== document.activeElement) {
      block.removeAttribute("tabindex");
    }
  }

  window.addEventListener("DOMContentLoaded", function () {
    if (!("ResizeObserver" in window)) return;
    var blocks = new Map();
    var observer = new ResizeObserver(function (entries) {
      entries.forEach(function (entry) {
        update(entry.target, blocks.get(entry.target));
      });
    });
    document.querySelectorAll('pre[tabindex="0"]').forEach(function (block) {
      // With linenos=table, the table scrolls and the line numbers are a block of their own
      var table = block.closest(".lntable");
      if (table && !block.closest(".lntd:last-child")) {
        block.removeAttribute("tabindex");
        return;
      }
      var scroller = table || block;
      blocks.set(scroller, block);
      observer.observe(scroller);
    });
  });
})();
