/**
 * Kizora Event Gallery — Editorial Landing Script
 * Controls theme toggling, scroll interactions, and future event story routing.
 */
(() => {
  "use strict";

  // ================= 01. THEME SYNCHRONIZATION =================
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");

  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeStorageSet(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (e) {}
  }

  // Restore saved theme
  const savedTheme = safeStorageGet("kizora-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      safeStorageSet("kizora-theme", next);
    });
  }

  // ================= 02. COPYRIGHT YEAR =================
  const copyrightYear = document.getElementById("copyrightYear");
  if (copyrightYear) {
    copyrightYear.textContent = new Date().getFullYear();
  }

  // ================= 03. SCROLL TO TOP =================
  const scrollToTopBtn = document.getElementById("scrollToTop");
  if (scrollToTopBtn) {
    window.addEventListener(
      "scroll",
      () => {
        if (window.scrollY > 320) {
          scrollToTopBtn.classList.add("visible");
        } else {
          scrollToTopBtn.classList.remove("visible");
        }
      },
      { passive: true }
    );

    scrollToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  // ================= 05. SUBTLE ENTRANCE REVEAL ON SCROLL =================
  //if ("IntersectionObserver" in window) {
    //const observer = new IntersectionObserver(
      //(entries) => {
        //entries.forEach((entry) => {
          //if (entry.isIntersecting) {
            //entry.target.classList.add("is-visible");
            //observer.unobserve(entry.target);
          //}
        //});
      //},
      //{
        //threshold: 0.1,
     // }
    //);

    //document.querySelectorAll(".experience-card, .milestone-conclusion").forEach((el) => {
      //observer.observe(el);
    //});
 // }
})();
