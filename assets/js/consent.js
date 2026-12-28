// Runs the scripts that params.requireConsent holds back, once the reader agrees.
// A consent banner calls window.blowfishConsent.grant() or revoke().
(function () {
  const key = "blowfish-consent";
  const blocked = 'script[type="text/plain"][data-category="analytics"]';

  function read() {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function write(value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Without storage the choice lasts for this page only.
    }
  }

  // A script only runs when it is inserted, so each one is replaced by a copy.
  function run() {
    document.querySelectorAll(blocked).forEach((script) => {
      const copy = document.createElement("script");
      for (const { name, value } of script.attributes) {
        if (name !== "type") copy.setAttribute(name, value);
      }
      copy.async = script.hasAttribute("async");
      copy.textContent = script.textContent;
      script.replaceWith(copy);
    });
  }

  function announce(granted) {
    document.dispatchEvent(new CustomEvent("blowfish:consent", { detail: { granted } }));
  }

  window.blowfishConsent = {
    // "granted", "denied" or null when the reader has not chosen yet
    status: read,
    grant() {
      write("granted");
      run();
      announce(true);
    },
    // Scripts that already ran keep running until the next page.
    revoke() {
      write("denied");
      announce(false);
    },
  };

  if (read() === "granted") run();
  document.dispatchEvent(new CustomEvent("blowfish:consent-ready"));
})();
