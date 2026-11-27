
 // KIZORA — Theme Toggle
const root = document.documentElement;
const toggleBtn = document.getElementById("themeToggle");

function localStorageSafeGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (e) {
    return null;
  }
}

function localStorageSafeSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch (e) {}
}

const saved = localStorageSafeGet("kizora-theme");

if (saved === "light" || saved === "dark") {
  root.setAttribute("data-theme", saved);
}

if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    const current = root.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";

    root.setAttribute("data-theme", next);
    localStorageSafeSet("kizora-theme", next);
    renderTurnstile();
  });
}

// KIZORA — Cloudflare Turnstile
const TURNSTILE_SITE_KEY = "1x00000000000000000000AA";

function getTurnstileTheme() {
  return root.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
}

function renderTurnstile() {
  const widgets = document.querySelectorAll(
    "#turnstile-widget, #turnstile-widget-mobile"
  );

  if (!widgets.length || !window.turnstile) return;

  widgets.forEach((widget) => {
    widget.replaceChildren();

    window.turnstile.render(widget, {
      sitekey: TURNSTILE_SITE_KEY,
      theme: getTurnstileTheme(),
      size: window.matchMedia("(max-width: 380px)").matches
        ? "flexible"
        : "normal"
    });
  });
}

window.addEventListener("load", renderTurnstile);

// KIZORA — Contact submission confirmation
const contactSuccessPopup = document.getElementById("contactSuccessPopup");
let popupTrigger = null;

function closeContactSuccessPopup() {
  if (!contactSuccessPopup || contactSuccessPopup.hidden) return;

  contactSuccessPopup.hidden = true;
  popupTrigger?.focus();
}

function showContactSuccessPopup(trigger) {
  if (!contactSuccessPopup) return;

  popupTrigger = trigger;
  contactSuccessPopup.hidden = false;
  contactSuccessPopup.querySelector(".contact-success-popup__done")?.focus();
}

contactSuccessPopup?.addEventListener("click", (event) => {
  if (event.target.closest("[data-popup-close='true']")) {
    closeContactSuccessPopup();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeContactSuccessPopup();
});

// KIZORA — Contact Form → Power Automate
const POWER_AUTOMATE_URL =
  "PASTE_YOUR_POWER_AUTOMATE_URL_HERE";

document.querySelectorAll(".contact-form").forEach((contactForm) => {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const btn = contactForm.querySelector(".contact-submit");
    if (!btn) return;

    const formData = new FormData(contactForm);

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !subject || !message) {
      alert("Please complete all required fields.");
      return;
    }

    if (
      !POWER_AUTOMATE_URL ||
      POWER_AUTOMATE_URL === "https://default3ad0c482e2974da08ebe10c163b4ef.e9.environment.api.powerplatform.com:443/powerautomate/automations/direct/cu/31/workflows/268bbc1df98f482eb8c7e41e69434fa9/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=FkEO-zc5iUBcOZFXcx2gvpovO5bbZaenhfH5jwvAUnc"
    ) {
      console.error("Power Automate URL has not been configured.");
      alert("The contact form is not configured yet. Please try again later.");
      return;
    }

    const original = btn.innerHTML;
    btn.disabled = true;
    btn.textContent = "Sending...";

    try {
      const response = await fetch("https://default3ad0c482e2974da08ebe10c163b4ef.e9.environment.api.powerplatform.com:443/powerautomate/automations/direct/cu/31/workflows/268bbc1df98f482eb8c7e41e69434fa9/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=FkEO-zc5iUBcOZFXcx2gvpovO5bbZaenhfH5jwvAUnc", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          source: "Website"
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      btn.innerHTML = `
        <span>Message Sent</span>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5 12.5l4.2 4L19 7"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      `;

      contactForm.reset();
      showContactSuccessPopup(btn);

      setTimeout(() => {
        btn.innerHTML = original;
        btn.disabled = false;
      }, 2200);

    } catch (error) {
      console.error("Contact form submission failed:", error);
      btn.textContent = "Try Again";
      alert(
        "Your message could not be submitted. Please try again. If the problem continues, check the browser console."
      );

      setTimeout(() => {
        btn.innerHTML = original;
        btn.disabled = false;
      }, 2500);
    }
  });
});

// KIZORA — Scroll to Top
const scrollToTop = document.getElementById("scrollToTop");

if (scrollToTop) {
  const updateScrollToTop = () => {
    if (window.scrollY > 240) {
      scrollToTop.classList.add("show");
    } else {
      scrollToTop.classList.remove("show");
    }
  };

  window.addEventListener("scroll", updateScrollToTop, { passive: true });
  updateScrollToTop();

  const footer = document.querySelector(".site-footer");

  if (footer && "IntersectionObserver" in window) {
    const footerObserver = new IntersectionObserver(([entry]) => {
      const footerIsVisible = entry.isIntersecting;

      scrollToTop.classList.toggle("footer-visible", footerIsVisible);
      scrollToTop.tabIndex = footerIsVisible ? -1 : 0;
    });

    footerObserver.observe(footer);
  }

  scrollToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}
