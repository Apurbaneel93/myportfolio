(function () {
  var storageKey = "apurba-portfolio-theme";

  function getSavedTheme() {
    try {
      return localStorage.getItem(storageKey) || "";
    } catch (error) {
      return "";
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(storageKey, theme);
    } catch (error) {
      return;
    }
  }

  function initWithJquery($) {
    if (getSavedTheme() === "dark") {
      $("body").addClass("dark-mode");
      $(".theme-toggle").attr("aria-label", "Switch to light mode");
    }

    $(".theme-toggle").on("click", function () {
      $("body").toggleClass("dark-mode");

      var isDark = $("body").hasClass("dark-mode");
      $(this).attr("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      saveTheme(isDark ? "dark" : "light");
    });

    $(".topbar a[href^='#']").on("click", function (event) {
      var target = $($(this).attr("href"));

      if (!target.length) {
        return;
      }

      event.preventDefault();
      $("html, body").animate({
        scrollTop: target.offset().top - $(".site-header").outerHeight() - 12
      }, 450);
    });

    $("#copyright-year").text(new Date().getFullYear());
  }

  function initWithoutJquery() {
    var body = document.body;
    var toggle = document.querySelector(".theme-toggle");
    var year = document.getElementById("copyright-year");
    var header = document.querySelector(".site-header");

    if (getSavedTheme() === "dark") {
      body.classList.add("dark-mode");
      toggle.setAttribute("aria-label", "Switch to light mode");
    }

    toggle.addEventListener("click", function () {
      body.classList.toggle("dark-mode");

      var isDark = body.classList.contains("dark-mode");
      toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      saveTheme(isDark ? "dark" : "light");
    });

    document.querySelectorAll(".topbar a[href^='#']").forEach(function (link) {
      link.addEventListener("click", function (event) {
        var target = document.querySelector(link.getAttribute("href"));

        if (!target) {
          return;
        }

        event.preventDefault();
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - header.offsetHeight - 12,
          behavior: "smooth"
        });
      });
    });

    year.textContent = new Date().getFullYear();
  }

  if (window.jQuery) {
    window.jQuery(initWithJquery);
  } else {
    document.addEventListener("DOMContentLoaded", initWithoutJquery);
  }
})();
