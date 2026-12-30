function _getDefaultPackeryOptions() {
  return {
    percentPosition: true,
    gutter: 5,
    resize: true,
    originLeft: document.documentElement.dir !== "rtl",
  };
}

function _getPackeryOptions(nodeGallery) {
  const defaults = _getDefaultPackeryOptions();
  const {
    packeryGutter,
    packeryPercentPosition,
    packeryResize,
  } = nodeGallery.dataset;

  return {
    originLeft: defaults.originLeft,
    percentPosition:
      packeryPercentPosition !== undefined
        ? packeryPercentPosition === "true"
        : defaults.percentPosition,
    gutter:
      packeryGutter !== undefined ? parseInt(packeryGutter, 10) : defaults.gutter,
    resize:
      packeryResize !== undefined ? packeryResize === "true" : defaults.resize,
  };
}

// Zoomable images open with the keyboard too.
function _enableKeyboardZoom(nodeGallery) {
  const images = Array.from(nodeGallery.querySelectorAll("img.medium-zoom-image"));

  images.forEach((image, index) => {
    if (image.closest("a, button")) return;
    image.tabIndex = 0;
    image.setAttribute("role", "button");
    image.setAttribute("aria-label", image.alt || `${index + 1} / ${images.length}`);
    image.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      image.click();
    });
  });
}

(function init() {
  // Images carry their dimensions, so the grid is right before they load.
  window.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".gallery").forEach((nodeGallery) => {
      const packery = new Packery(nodeGallery, _getPackeryOptions(nodeGallery));

      _enableKeyboardZoom(nodeGallery);

      // Remote images and SVGs may not have dimensions.
      window.addEventListener("load", () => packery.layout());
      nodeGallery.querySelectorAll("img:not([width])").forEach((image) => {
        image.addEventListener("load", () => packery.layout());
      });

      // In a closed tab or accordion there is nothing to measure until it opens.
      let width = nodeGallery.offsetWidth;
      new ResizeObserver(() => {
        const wasHidden = width === 0;
        width = nodeGallery.offsetWidth;
        if (wasHidden && width > 0) packery.layout();
      }).observe(nodeGallery);
    });
  });
})();
