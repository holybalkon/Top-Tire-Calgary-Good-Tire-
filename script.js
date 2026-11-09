/* Progressive enhancement only.
   All content is in the HTML; JS just toggles the FAQ accordion.
   Collapse is done with CSS grid-template-rows (not display:none),
   so answers remain in the DOM and readable by crawlers. */
(function () {
  "use strict";

  // Signal that JS is available so CSS can switch from the
  // always-open no-js fallback to the interactive accordion.
  document.documentElement.classList.remove("no-js");

  var triggers = document.querySelectorAll(".faq-trigger");

  Array.prototype.forEach.call(triggers, function (btn) {
    var panel = document.getElementById(btn.getAttribute("aria-controls"));
    if (!panel) return;

    // Start collapsed now that JS controls the panels.
    panel.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");

    btn.addEventListener("click", function () {
      var expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      panel.classList.toggle("open", !expanded);
    });
  });
})();
