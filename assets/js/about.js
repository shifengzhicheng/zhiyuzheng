// WeChat QR panel toggle for the About page contact area.
(function () {
  function init() {
    var toggle = document.getElementById("wechat-toggle");
    var panel = document.getElementById("wechat-panel");

    if (!toggle || !panel) return;

    var setExpanded = function (expanded) {
      toggle.setAttribute("aria-expanded", expanded ? "true" : "false");

      if (expanded) {
        panel.hidden = false;
        requestAnimationFrame(function () {
          panel.classList.add("is-open");
          setTimeout(function () {
            panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }, 160);
        });
      } else {
        panel.classList.remove("is-open");
        window.setTimeout(function () {
          if (!panel.classList.contains("is-open")) {
            panel.hidden = true;
          }
        }, 280);
      }
    };

    toggle.addEventListener("click", function () {
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      setExpanded(!expanded);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
