/* Civ14 Wiki navigation & UX enhancements.
 * Compatible with mdBook v0.4.x (including vendored theme/index.hbs and stock themes).
 */
(function () {
  var main = document.querySelector("#content > main");
  if (main && !document.querySelector(".sidetoc")) {
    var sidetoc = document.createElement("div");
    sidetoc.className = "sidetoc";
    var nav = document.createElement("nav");
    nav.className = "pagetoc";
    nav.setAttribute("aria-label", "On this page");
    sidetoc.appendChild(nav);
    main.insertBefore(sidetoc, main.firstChild);
  }
  if (main && !document.getElementById("subpage-footer")) {
    var footer = document.createElement("footer");
    footer.id = "subpage-footer";
    var label = document.createElement("p");
    label.textContent = "In this section";
    footer.appendChild(label);
    main.parentElement.appendChild(footer);
  }
})();

var updateActiveToc = function () {
  var pagetoc = document.querySelector(".pagetoc");
  if (!pagetoc) return;

  var headers = document.getElementsByClassName("header");
  var current = null;
  Array.prototype.forEach.call(headers, function (el) {
    if (el.href && window.pageYOffset + 90 >= el.offsetTop) {
      current = el;
    }
  });

  pagetoc.querySelectorAll("a").forEach(function (link) {
    link.classList.remove("active");
    if (current && current.href.localeCompare(link.href) === 0) {
      link.classList.add("active");
    }
  });
};

window.addEventListener("load", function () {
  var main = document.querySelector("#content > main");
  var root = typeof path_to_root === "string" ? path_to_root : "";

  /* Scroll active sidebar link into view */
  var active = document.querySelector(".chapter li a.active");
  if (active) {
    active.scrollIntoView({
      behavior: "auto",
      block: "center",
      inline: "nearest",
    });
  }

  /* Make sidebar part titles clickable */
  var partPages = {
    Meta: "guides/playing.html",
    Guides: "guides/starter_guide.html",
    Gamemodes: "gamemodes/nomads.html",
  };
  document.querySelectorAll("#sidebar li.part-title").forEach(function (title) {
    var text = title.textContent.trim();
    var target = partPages[text];
    if (!target || title.querySelector("a")) return;
    var link = document.createElement("a");
    link.href = root + target;
    link.textContent = text;
    title.textContent = "";
    title.appendChild(link);
  });

  /* Quick-search button at top of sidebar */
  var scrollbox = document.querySelector("#sidebar .sidebar-scrollbox");
  var searchToggle = document.getElementById("search-toggle");
  if (scrollbox && searchToggle && !document.querySelector(".wiki-sidebar-search")) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "wiki-sidebar-search";
    btn.textContent = "Search the wiki";
    var kbd = document.createElement("kbd");
    kbd.textContent = "S";
    btn.appendChild(kbd);
    btn.addEventListener("click", function () {
      var wrapper = document.getElementById("search-wrapper");
      if (wrapper && wrapper.classList.contains("hidden")) {
        searchToggle.click();
      }
      var bar = document.getElementById("searchbar");
      if (bar) bar.focus();
    });
    scrollbox.insertBefore(btn, scrollbox.firstChild);
  }

  /* Wrap wide tables for clean mobile horizontal scrolling */
  if (main) {
    main.querySelectorAll("table").forEach(function (table) {
      if (table.parentElement && table.parentElement.classList.contains("wiki-table-wrap")) return;
      var wrap = document.createElement("div");
      wrap.className = "wiki-table-wrap";
      table.parentNode.insertBefore(wrap, table);
      wrap.appendChild(table);
    });
  }

  /* Breadcrumb trail ("You are here") derived from sidebar structure */
  var home = document.querySelector(".chapter > li.chapter-item > a");
  if (active && main && home && active !== home && !document.querySelector(".wiki-trail")) {
    var trail = document.createElement("nav");
    trail.className = "wiki-trail";
    trail.setAttribute("aria-label", "You are here");

    var homeLink = document.createElement("a");
    homeLink.href = home.href;
    homeLink.textContent = home.textContent.trim();
    trail.appendChild(homeLink);

    var addDivider = function () {
      var div = document.createElement("span");
      div.setAttribute("aria-hidden", "true");
      div.textContent = "\u203A";
      trail.appendChild(div);
    };

    /* Find preceding part-title in sidebar */
    var item = active.closest("li.chapter-item");
    var partTitle = null;
    for (var prev = item ? item.previousElementSibling : null; prev; prev = prev.previousElementSibling) {
      if (prev.classList.contains("part-title")) {
        partTitle = prev;
        break;
      }
    }
    if (partTitle) {
      addDivider();
      var partLink = partTitle.querySelector("a");
      if (partLink) {
        var a = document.createElement("a");
        a.href = partLink.href;
        a.textContent = partLink.textContent.trim();
        trail.appendChild(a);
      } else {
        var span = document.createElement("span");
        span.textContent = partTitle.textContent.trim();
        trail.appendChild(span);
      }
    }

    addDivider();
    var here = document.createElement("span");
    here.setAttribute("aria-current", "page");
    here.textContent = active.textContent.trim();
    trail.appendChild(here);

    var sidetoc = main.querySelector(":scope > .sidetoc");
    main.insertBefore(trail, sidetoc ? sidetoc.nextSibling : main.firstChild);
  }

  /* Populate section footer */
  var footer = document.getElementById("subpage-footer");
  if (footer) {
    footer.style.display = "none";
    var nextListEl = active && active.parentElement ? active.parentElement.nextElementSibling : null;
    var subpages = nextListEl ? nextListEl.querySelector(":scope > .section") : null;
    var fillFooter = function (titleText, items) {
      var ol = document.createElement("ol");
      items.forEach(function (srcLink) {
        var li = document.createElement("li");
        li.className = "chapter-item";
        var a = document.createElement("a");
        a.href = srcLink.href;
        a.textContent = srcLink.textContent.trim();
        if (srcLink === active) {
          a.setAttribute("aria-current", "page");
        }
        li.appendChild(a);
        ol.appendChild(li);
      });
      var heading = footer.querySelector("p");
      if (heading) heading.textContent = titleText;
      var oldList = footer.querySelector("ol");
      if (oldList) oldList.remove();
      footer.appendChild(ol);
      footer.style.display = "block";
    };

    if (subpages) {
      var links = Array.prototype.slice.call(subpages.querySelectorAll(":scope > li > a:not(.toggle)"));
      if (links.length > 0) fillFooter("In this section", links);
    } else if (active && active !== home) {
      /* Gather sibling links in the same sidebar part */
      var currentLi = active.closest("li.chapter-item");
      var partStart = null;
      for (var p = currentLi ? currentLi.previousElementSibling : null; p; p = p.previousElementSibling) {
        if (p.classList.contains("part-title")) {
          partStart = p;
          break;
        }
      }
      if (partStart) {
        var siblingLinks = [];
        for (var n = partStart.nextElementSibling; n && !n.classList.contains("part-title"); n = n.nextElementSibling) {
          var link = n.querySelector(":scope > a:not(.toggle)");
          if (link) siblingLinks.push(link);
        }
        if (siblingLinks.length > 1) {
          fillFooter("More in " + partStart.textContent.trim(), siblingLinks);
        }
      }
    }
  }

  /* Populate right-rail On This Page TOC */
  var pagetoc = document.querySelector(".pagetoc");
  if (!pagetoc) return;

  var headers = document.getElementsByClassName("header");
  if (headers.length < 2) {
    pagetoc.style.display = "none";
    return;
  }

  var tocTitle = document.createElement("p");
  tocTitle.className = "pagetoc-title";
  tocTitle.textContent = "On this page";
  pagetoc.appendChild(tocTitle);

  Array.prototype.forEach.call(headers, function (el) {
    if (!el.href || el.text === undefined) return;
    var link = document.createElement("a");
    var indent = "";
    if (el.parentElement && el.parentElement.tagName) {
      switch (el.parentElement.tagName) {
        case "H2":
          indent = "14px";
          break;
        case "H3":
          indent = "26px";
          break;
        case "H4":
          indent = "38px";
          break;
        case "H5":
          indent = "48px";
          break;
        default:
          break;
      }
    }
    link.textContent = el.text;
    if (indent) link.style.paddingLeft = indent;
    link.href = el.href;
    link.addEventListener("click", function () {
      pagetoc.querySelectorAll("a").forEach(function (a) {
        a.classList.remove("active");
      });
      link.classList.add("active");
    });
    pagetoc.appendChild(link);
  });

  updateActiveToc();
});

window.addEventListener("scroll", updateActiveToc, { passive: true });
