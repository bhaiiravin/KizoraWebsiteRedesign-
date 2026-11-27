// ==========================================================
// KIZORA — THEME TOGGLE
// ==========================================================

const root = document.documentElement;
const toggleBtn = document.getElementById("themeToggle");


// ----------------------------------------------------------
// SAFE LOCAL STORAGE
// ----------------------------------------------------------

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
    } catch (e) {
        // localStorage unavailable
    }
}


// ----------------------------------------------------------
// LOAD SAVED THEME
// ----------------------------------------------------------

const savedTheme = localStorageSafeGet("kizora-theme");

if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
}


// ----------------------------------------------------------
// THEME TOGGLE
// ----------------------------------------------------------

if (toggleBtn) {

    toggleBtn.addEventListener("click", () => {

        const currentTheme =
            root.getAttribute("data-theme");

        const nextTheme =
            currentTheme === "dark"
                ? "light"
                : "dark";

        root.setAttribute(
            "data-theme",
            nextTheme
        );

        localStorageSafeSet(
            "kizora-theme",
            nextTheme
        );

    });

}


// ==========================================================
// KIZORA — SCROLL TO TOP
// ==========================================================

const scrollToTop =
    document.getElementById("scrollToTop");

if (scrollToTop) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {
            scrollToTop.classList.add("show");
        } else {
            scrollToTop.classList.remove("show");
        }

    });


    scrollToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// ==========================================================
// KIZORA — SERVICE DATA
// ==========================================================

const serviceData = {

    enterprise: {

        title: "Enterprise Applications",

        features: [
            "Ease Of Intergration",
            "Expansion Of features",
            "System Integration",
            "API Development",
        
        ]

    },


    cloud: {

        title: "Cloud Solutions",

        features: [
            
            "AWS",
            "DevOps",
            "Docker",
            "Microsoft Azure",
        ]

    },


    ai: {

        title: "AI-Based Solutions",

        features: [
            "Generative AI",
            "Machine Learning",
            "Agentic AI",
            "Computer Vision",
             ]

    },


    "ai-automation": {

        title: "AI Automation",

        features: [
            "Agentic AI",
            "Workflow Automation",
            "Multi-Agent Systems",
            "Task Automation",
            "API Automation",
            "Human-in-the-Loop",
        ]

    }

};


// ==========================================================
// GET SERVICE CARDS
// ==========================================================

const serviceCards =
    document.querySelectorAll(".service-card");


// ==========================================================
// ADD KEYWORDS TO EXPANDABLE CARDS
// ==========================================================

serviceCards.forEach(card => {

    const service =
        card.dataset.service;

    const data =
        serviceData[service];

    const keywordContainer =
        card.querySelector(".service-keywords");


    if (!data || !keywordContainer) {
        return;
    }


    keywordContainer.innerHTML = "";


    data.features.forEach(feature => {

        const keyword =
            document.createElement("span");

        keyword.className =
            "service-keyword";

        keyword.textContent =
            feature;

        keywordContainer.appendChild(keyword);

    });

});


// ==========================================================
// EXPANDABLE CARDS — CLOSE OTHER CARDS
// ==========================================================

function closeOtherExpandableCards(currentCard) {

    serviceCards.forEach(card => {

        // Never expand/collapse AI Automation here
        if (
            card !== currentCard &&
            !card.classList.contains("automation-card")
        ) {

            card.classList.remove("expanded");

            card.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });

}


// ==========================================================
// EXPANDABLE CARD TOGGLE
// ==========================================================

function toggleExpandableCard(card) {

    // AI Automation is handled separately
    if (card.classList.contains("automation-card")) {
        openAutomationPopup();
        return;
    }


    const isExpanded =
        card.classList.contains("expanded");


    if (!isExpanded) {

        closeOtherExpandableCards(card);

        card.classList.add("expanded");

        card.setAttribute(
            "aria-expanded",
            "true"
        );

    } else {

        card.classList.remove("expanded");

        card.setAttribute(
            "aria-expanded",
            "false"
        );

    }

}


// ==========================================================
// AI AUTOMATION POPUP
// ==========================================================

const serviceModal =
    document.getElementById("serviceModal");

const serviceModalBackdrop =
    document.getElementById("serviceModalBackdrop");

const serviceModalClose =
    document.getElementById("serviceModalClose");

const serviceModalTitle =
    document.getElementById("serviceModalTitle");

const serviceModalKeywords =
    document.getElementById("serviceModalKeywords");


// ----------------------------------------------------------
// OPEN POPUP
// ----------------------------------------------------------

function openAutomationPopup() {

    if (!serviceModal) {
        console.error(
            "AI Automation popup not found in HTML."
        );
        return;
    }


    const data =
        serviceData["ai-automation"];


    // Set popup title
    if (serviceModalTitle) {

        serviceModalTitle.textContent =
            data.title;

    }


    // Clear old keywords
    if (serviceModalKeywords) {

        serviceModalKeywords.innerHTML = "";


        data.features.forEach(feature => {

            const keyword =
                document.createElement("span");

            keyword.className =
                "modal-keyword";

            keyword.textContent =
                feature;

            serviceModalKeywords.appendChild(
                keyword
            );

        });

    }


    // Open popup
    serviceModal.classList.add("active");

    document.body.classList.add(
        "modal-open"
    );

}


// ----------------------------------------------------------
// CLOSE POPUP
// ----------------------------------------------------------

function closeAutomationPopup() {

    if (!serviceModal) {
        return;
    }


    serviceModal.classList.remove(
        "active"
    );

    document.body.classList.remove(
        "modal-open"
    );

}


// ==========================================================
// CARD CLICK EVENTS
// ==========================================================

serviceCards.forEach(card => {

    card.addEventListener(
        "click",
        function (event) {

            // AI Automation → POPUP
            if (
                card.classList.contains(
                    "automation-card"
                )
            ) {

                event.stopPropagation();

                openAutomationPopup();

                return;
            }


            // Other 3 cards → EXPAND
            toggleExpandableCard(card);

        }
    );

});


// ==========================================================
// KEYBOARD ACCESS
// ==========================================================

serviceCards.forEach(card => {

    card.setAttribute(
        "tabindex",
        "0"
    );

    card.setAttribute(
        "role",
        "button"
    );


    card.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {

                event.preventDefault();


                // AI Automation
                if (
                    card.classList.contains(
                        "automation-card"
                    )
                ) {

                    openAutomationPopup();

                    return;

                }


                // Other cards
                toggleExpandableCard(card);

            }

        }
    );

});


// ==========================================================
// POPUP CLOSE BUTTON
// ==========================================================

if (serviceModalClose) {

    serviceModalClose.addEventListener(
        "click",
        function (event) {

            event.stopPropagation();

            closeAutomationPopup();

        }
    );

}


// ==========================================================
// POPUP BACKDROP CLICK
// ==========================================================

if (serviceModalBackdrop) {

    serviceModalBackdrop.addEventListener(
        "click",
        function () {

            closeAutomationPopup();

        }
    );

}


// ==========================================================
// ESCAPE KEY
// ==========================================================

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape" &&
            serviceModal &&
            serviceModal.classList.contains("active")
        ) {

            closeAutomationPopup();

        }

    }
); 
/* ==========================================================
   MOBILE MENU LOGIC
========================================================== 
document.addEventListener('DOMContentLoaded', () => {
  const hamburgerMenu = document.getElementById('hamburgerMenu');
  const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');
  
  if (!hamburgerMenu || !mobileMenuOverlay) return;

  function openMobileMenu() {
    hamburgerMenu.classList.add('is-active');
    hamburgerMenu.setAttribute('aria-expanded', 'true');
    mobileMenuOverlay.classList.remove('is-closing');
    mobileMenuOverlay.classList.add('is-open');
    document.body.classList.add('mobile-menu-open');
  }

  function closeMobileMenu() {
    hamburgerMenu.classList.remove('is-active');
    hamburgerMenu.setAttribute('aria-expanded', 'false');
    
    // Add closing class for reverse animation
    mobileMenuOverlay.classList.remove('is-open');
    mobileMenuOverlay.classList.add('is-closing');
    
    // Wait for the reverse animation to finish (500ms) before removing body class
    setTimeout(() => {
      mobileMenuOverlay.classList.remove('is-closing');
      document.body.classList.remove('mobile-menu-open');
    }, 500);
  }

  hamburgerMenu.addEventListener('click', () => {
    if (hamburgerMenu.classList.contains('is-active')) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  // Close menu when clicking outside the container (on the overlay background)
  mobileMenuOverlay.addEventListener('click', (e) => {
    if (e.target === mobileMenuOverlay) {
      closeMobileMenu();
    }
  });

  // Close menu when clicking a link
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });
});
*/