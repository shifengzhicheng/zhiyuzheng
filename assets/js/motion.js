// Progressive scroll reveal mirroring the restrained motion scale on CODA-PD.
// Content stays readable with JavaScript disabled because data-reveal is only
// attached here when IntersectionObserver is active and motion is permitted.
(function () {
  var root = document.documentElement;
  root.classList.add("js");

  function markReady() {
    root.setAttribute("data-reveal-ready", "");
  }

  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    markReady();
    return;
  }

  var groups = [
    ".about-page .clearfix > *",
    ".publications ol.bibliography",
    ".about-page .news tbody",
    ".projects > .container > .row",
    ".post-list",
  ];
  var singles = [
    ".about-page .post-header",
    ".about-page .profile",
    ".about-page .social",
  ];
  var nodes = [];

  groups.forEach(function (selector) {
    document.querySelectorAll(selector).forEach(function (group) {
      var children = Array.prototype.slice.call(group.children);
      if (!children.length) return;
      group.setAttribute("data-reveal-group", "");
      children.forEach(function (child) {
        child.setAttribute("data-reveal", "");
        nodes.push(child);
      });
    });
  });

  singles.forEach(function (selector) {
    document.querySelectorAll(selector).forEach(function (el) {
      if (el.hasAttribute("data-reveal")) return;
      el.setAttribute("data-reveal", "");
      nodes.push(el);
    });
  });

  if (!nodes.length) {
    markReady();
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -6% 0px" }
  );

  nodes.forEach(function (node) {
    observer.observe(node);
  });

  markReady();
})();
