var fuse;
var client;
var queryCount = 0;
var showButton = document.getElementById("search-button");
var showButtonMobile = document.getElementById("search-button-mobile");
var hideButton = document.getElementById("close-search-button");
var wrapper = document.getElementById("search-wrapper");
var modal = document.getElementById("search-modal");
var input = document.getElementById("search-query");
var output = document.getElementById("search-results");
var statusMessage = document.getElementById("search-status");
var statusTimer = null;
var statusTerm = "";
var first = output.firstChild;
var last = output.lastChild;
var searchVisible = false;
var indexed = false;
var hasResults = false;
var previouslyFocused = null;

// Listen for events
showButton ? showButton.addEventListener("click", displaySearch) : null;
showButtonMobile ? showButtonMobile.addEventListener("click", displaySearch) : null;
hideButton.addEventListener("click", hideSearch);
wrapper.addEventListener("click", hideSearch);
modal.addEventListener("click", function (event) {
  event.stopPropagation();
  event.stopImmediatePropagation();
  return false;
});
// With no result to move focus to, Enter in the field submits the form around it.
// That form has no action, so the browser reloads the page to "?" and the modal
// is gone. Nothing here is submitted; the query runs on each keystroke.
modal.addEventListener("submit", function (event) {
  event.preventDefault();
});

const shortcutHint = document.getElementById("search-shortcut-hint");
if (shortcutHint && !/Mac|iPhone|iPad/.test(navigator.platform)) {
  shortcutHint.textContent = "Ctrl K";
}

document.addEventListener("keydown", function (event) {
  // Forward slash to open search wrapper
  if (event.key == "/") {
    const active = document.activeElement;
    const tag = active.tagName;
    const isInputField = tag === "INPUT" || tag === "TEXTAREA" || active.isContentEditable;

    if (!searchVisible && !isInputField) {
      event.preventDefault();
      displaySearch();
    }
  }

  // Cmd+K (macOS) / Ctrl+K to toggle search wrapper
  if (event.key && event.key.toLowerCase() == "k" && (event.metaKey || event.ctrlKey)) {
    event.preventDefault();
    if (searchVisible) {
      hideSearch();
    } else {
      displaySearch();
    }
  }

  // Esc to close search wrapper
  if (event.key == "Escape") {
    hideSearch();
  }

  // Trap Tab / Shift+Tab focus inside the modal while it is open
  if (event.key == "Tab" && searchVisible) {
    var focusable = modal.querySelectorAll('a[href], button, input, [tabindex="0"]');
    if (focusable.length > 0) {
      var firstFocusable = focusable[0];
      var lastFocusable = focusable[focusable.length - 1];
      if (!modal.contains(document.activeElement)) {
        event.preventDefault();
        firstFocusable.focus();
      } else if (event.shiftKey && document.activeElement == firstFocusable) {
        event.preventDefault();
        lastFocusable.focus();
      } else if (!event.shiftKey && document.activeElement == lastFocusable) {
        event.preventDefault();
        firstFocusable.focus();
      }
    }
  }

  // Down arrow to move down results list
  if (event.key == "ArrowDown") {
    if (searchVisible && hasResults) {
      event.preventDefault();
      if (document.activeElement == input) {
        first.focus();
      } else if (document.activeElement == last) {
        last.focus();
      } else {
        document.activeElement.parentElement.nextSibling.firstElementChild.focus();
      }
    }
  }

  // Up arrow to move up results list
  if (event.key == "ArrowUp") {
    if (searchVisible && hasResults) {
      event.preventDefault();
      if (document.activeElement == input) {
        input.focus();
      } else if (document.activeElement == first) {
        input.focus();
      } else {
        document.activeElement.parentElement.previousSibling.firstElementChild.focus();
      }
    }
  }

  // Enter to get to results
  if (event.key == "Enter") {
    if (searchVisible && hasResults) {
      event.preventDefault();
      if (document.activeElement == input) {
        first.focus();
      } else {
        document.activeElement.click();
      }
    }
  }
});

// Update search on each keypress
input.onkeyup = function (event) {
  executeQuery(this.value);
};

function displaySearch() {
  if (!indexed) {
    buildIndex();
  }
  if (!searchVisible) {
    previouslyFocused = document.activeElement;
    document.body.style.overflow = "hidden";
    wrapper.style.visibility = "visible";
    input.focus();
    searchVisible = true;
  }
}

function hideSearch() {
  if (searchVisible) {
    document.body.style.overflow = "visible";
    wrapper.style.visibility = "hidden";
    input.value = "";
    output.innerHTML = "";
    queryCount++;
    updateStatus("", 0);
    if (
      previouslyFocused &&
      previouslyFocused !== document.body &&
      typeof previouslyFocused.focus === "function" &&
      document.contains(previouslyFocused)
    ) {
      previouslyFocused.focus();
    } else {
      // Nothing had focus when search opened: a keyboard shortcut, or a click in a
      // browser that does not focus buttons. Focusing <body> does nothing, so use the
      // search button. Only one of the two is displayed, and focus() skips the other.
      // The reader may be halfway down the page: don't scroll.
      if (document.activeElement) {
        document.activeElement.blur();
      }
      [showButton, showButtonMobile].forEach(function (button) {
        if (button) {
          button.focus({ preventScroll: true });
        }
      });
    }
    previouslyFocused = null;
    searchVisible = false;
  }
}

function fetchJSON(path, callback) {
  var httpRequest = new XMLHttpRequest();
  httpRequest.onreadystatechange = function () {
    if (httpRequest.readyState === 4) {
      if (httpRequest.status === 200) {
        var data = JSON.parse(httpRequest.responseText);
        if (callback) callback(data);
      }
    }
  };
  httpRequest.open("GET", path);
  httpRequest.send();
}

function buildIndex() {
  // Hugo's own search index, when the site has one
  if (wrapper.dataset.client) {
    indexed = true;
    import(wrapper.dataset.client)
      .then(function (module) {
        client = module.createSearch();
        executeQuery(input.value);
      })
      .catch(function (error) {
        indexed = false;
        console.error("Search could not load:", error);
      });
    return;
  }

  var baseURL = wrapper.getAttribute("data-url");
  baseURL = baseURL.replace(/\/?$/, "/");
  fetchJSON(baseURL + "index.json", function (data) {
    var options = {
      shouldSort: true,
      ignoreLocation: true,
      threshold: 0.0,
      includeMatches: true,
      keys: [
        { name: "title", weight: 0.8 },
        { name: "section", weight: 0.2 },
        { name: "summary", weight: 0.6 },
        { name: "content", weight: 0.4 },
      ],
    };
    /*var finalIndex = [];
    for (var i in data) {
      if(data[i].type != "users" && data[i].type != "tags" && data[i].type != "categories"){
        finalIndex.push(data[i]);
      }
    }*/
    fuse = new Fuse(data, options);
    indexed = true;
    executeQuery(input.value);
  });
}

function escapeHTML(text) {
  var div = document.createElement("div");
  div.textContent = text || "";
  return div.innerHTML.replace(/"/g, "&quot;");
}

// Give a result of Hugo's search the shape of an entry in index.json.
function fromHugo(result) {
  var meta = result.meta || {};
  return {
    item: {
      title: escapeHTML(result.title),
      section: escapeHTML(meta.section),
      date: escapeHTML(meta.date),
      summary: escapeHTML(result.snippet),
      permalink: encodeURI(decodeURI(result.url)),
      externalUrl: meta.externalUrl ? escapeHTML(meta.externalUrl) : "",
    },
  };
}

function executeQuery(term) {
  if (!indexed) {
    buildIndex();
  }
  if (client) {
    // Answers come back later, so drop those for a term that has changed since.
    var count = ++queryCount;
    if (term.trim() === "") {
      showResults(term, []);
      return;
    }
    client.search(term, { limit: 50 }).then(function (answer) {
      if (count !== queryCount || !searchVisible) {
        return;
      }
      var found = answer.results.filter(function (result) {
        return !(result.meta && result.meta.exclude);
      });
      showResults(term, found.map(fromHugo));
    });
    return;
  }
  if (!fuse) {
    return;
  }
  // Fuse answers an empty term with the whole index, so treat a blank field as no
  // query. Opening with "/" or Ctrl K ends on a keyup in the field that just took
  // focus, and deleting the last character is a keyup too.
  showResults(term, term.trim() === "" ? [] : fuse.search(term));
}

function showResults(term, results) {
  let resultsHTML = "";

  if (results.length > 0) {
    results.forEach(function (value, key) {
      var html = value.item.summary;
      var div = document.createElement("div");
      div.innerHTML = html;
      value.item.summary = escapeHTML(div.textContent || div.innerText || "");
      var title = value.item.externalUrl
        ? value.item.title +
          '<span class="text-xs ml-2 align-center cursor-default text-neutral-400 dark:text-neutral-500">' +
          value.item.externalUrl +
          "</span>"
        : value.item.title;
      var linkconfig = value.item.externalUrl
        ? 'target="_blank" rel="noopener" href="' + value.item.externalUrl + '"'
        : 'href="' + value.item.permalink + '"';
      resultsHTML =
        resultsHTML +
        `<li class="mb-2">
          <a class="flex items-center px-3 py-2 rounded-md appearance-none bg-neutral-100 dark:bg-neutral-700 focus:bg-primary-100 hover:bg-primary-100 dark:hover:bg-primary-900 dark:focus:bg-primary-900 focus:outline-dotted focus:outline-transparent focus:outline-2" 
          ${linkconfig} tabindex="0">
            <div class="grow">
              <div class="-mb-1 text-lg font-bold">
                ${title}
              </div>
              <div class="text-sm text-neutral-500 dark:text-neutral-400">${value.item.section}<span class="px-2 text-primary-500">&middot;</span>${value.item.date ? value.item.date : ""}</span></div>
              <div class="text-sm italic">${value.item.summary}</div>
            </div>
            <div class="ml-2 ltr:block rtl:hidden text-neutral-500">&rarr;</div>
            <div class="mr-2 ltr:hidden rtl:block text-neutral-500">&larr;</div>
          </a>
        </li>`;
    });
    hasResults = true;
  } else {
    resultsHTML = "";
    hasResults = false;
  }

  output.innerHTML = resultsHTML;
  if (results.length > 0 && output.firstChild) {
    first = output.firstChild.firstElementChild;
    last = output.lastChild.firstElementChild;
  }
  updateStatus(term, results.length);
}

// Tell screen readers how many results there are, and show "No results" on screen
// when a search finds nothing, so an empty list does not look like a search that
// never ran. One element does both, so the sentence is announced once and read once.
function updateStatus(term, count) {
  // Every keyup runs the query again, the arrow keys and Shift included. Only a
  // changed term is news. Compare it as Fuse gets it: "docs " can find fewer pages
  // than "docs", so only a blank term is normalised.
  if (term.trim() === "") {
    term = "";
  }
  if (!statusMessage || term === statusTerm) {
    return;
  }
  statusTerm = term;
  clearTimeout(statusTimer);
  // Results replace "No results" on screen at once. The line itself stays while
  // the reader types on through a term without hits, instead of blinking per key.
  if (term === "" || count > 0) {
    statusMessage.classList.add("sr-only");
  }
  if (term === "") {
    statusMessage.textContent = "";
    return;
  }
  // Wait until typing pauses, or every keystroke is announced.
  statusTimer = setTimeout(function () {
    var text =
      count === 0 ? statusMessage.dataset.noResults : statusMessage.dataset.resultsCount.replace("%d", count);
    var show = function () {
      statusMessage.textContent = text;
      statusMessage.classList.toggle("sr-only", count > 0);
    };
    // A live region only speaks when its content changes, so a second search with
    // the same count would go unannounced. Empty it first and write a task later.
    if (statusMessage.textContent === text) {
      statusMessage.textContent = "";
      statusTimer = setTimeout(show, 50);
    } else {
      show();
    }
  }, 350);
}
