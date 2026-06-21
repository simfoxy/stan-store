(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var header = document.querySelector(".site-header");
  var navToggle = document.querySelector(".nav-toggle");
  var navPanel = document.querySelector(".nav-panel");

  function setHeaderScrolled() {
    if (window.scrollY > 8) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }

  function toggleNav() {
    var isOpen = navPanel.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    header.classList.toggle("menu-open", isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  navToggle.addEventListener("click", toggleNav);

  navPanel.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (navPanel.classList.contains("is-open")) {
        toggleNav();
      }
    });
  });

  window.addEventListener("scroll", setHeaderScrolled, { passive: true });
  setHeaderScrolled();

  var pageLoader = document.getElementById("page-loader");
  if (pageLoader) {
    window.addEventListener("load", function () {
      setTimeout(function () {
        pageLoader.classList.add("is-hidden");
      }, 350);
    });

    document.addEventListener("click", function (e) {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
        return;
      }
      var link = e.target.closest("a[href]");
      if (!link || link.target === "_blank") {
        return;
      }
      var href = link.getAttribute("href");
      if (!href || href.charAt(0) === "#") {
        return;
      }
      var url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin) {
        return;
      }
      pageLoader.classList.remove("is-hidden");
    });
  }

  if ("IntersectionObserver" in window) {
    var revealTargets = document.querySelectorAll(".reveal, .reveal-group");
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealTargets.forEach(function (target) {
      observer.observe(target);
    });
  } else {
    document.querySelectorAll(".reveal, .reveal-group").forEach(function (target) {
      target.classList.add("is-visible");
    });
  }
})();
