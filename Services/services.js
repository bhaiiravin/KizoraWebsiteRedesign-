/* =========================================================
   KIZORA SERVICES
   COMPLETE INTERACTION JAVASCRIPT
   ========================================================= */

const root = document.documentElement;

const orbit = document.getElementById("servicesOrbit");

const serviceCards = document.querySelectorAll(".service-card");

const closeButtons = document.querySelectorAll(".close-card");

const detailLinks = document.querySelectorAll(".detail-link");

const themeToggle = document.getElementById("themeToggle");

const hero = document.querySelector(".hero");


/* =========================================================
   GLOBAL STATE
   ========================================================= */

let closeClicked = false;

let activeCard = null;

let wasDesktop = window.innerWidth > 700;


/* =========================================================
   POSITION SERVICE CARDS AROUND ORBIT
   =========================================================
   
   5 cards are distributed evenly around the orbit:

        01
     05     02

     04     03

   Each card is separated by 72 degrees.

   The position is calculated from the actual rendered
   orbit-ring size, so it remains stable on:

   - 1366px
   - 1600px
   - 1886px
   - 2560px
   - 3840px
   - scaled tablet layouts

   ========================================================= */

function positionServiceCards() {

    if (!orbit) {
        return;
    }


    /* -----------------------------------------------------
       MOBILE
       -----------------------------------------------------

       On mobile the CSS converts cards into a vertical
       layout, so remove the desktop positioning variables.
       ----------------------------------------------------- */

    if (window.innerWidth <= 700) {

        serviceCards.forEach(function (card) {

            card.style.removeProperty("--card-x");

            card.style.removeProperty("--card-y");

        });

        return;
    }


    /* -----------------------------------------------------
       FIND ORBIT RING
       ----------------------------------------------------- */

    const orbitRing = orbit.querySelector(".orbit-ring");

    if (!orbitRing) {
        return;
    }


    /* -----------------------------------------------------
       GET ACTUAL RENDERED ORBIT SIZE
       -----------------------------------------------------

       getBoundingClientRect() is intentional here.

       It gives us the actual visual size of the orbit
       after CSS scaling, viewport changes, etc.
       ----------------------------------------------------- */

    const ringRect = orbitRing.getBoundingClientRect();


    /* -----------------------------------------------------
       CALCULATE CARD RADIUS
       -----------------------------------------------------

       The +25px keeps the cards slightly outside the
       orbit ring instead of placing their center exactly
       on the ring.
       ----------------------------------------------------- */

    const radius =
        Math.min(
            ringRect.width,
            ringRect.height
        ) / 2 + 25;


    /* -----------------------------------------------------
       5 SERVICE CARDS
       ----------------------------------------------------- */

    const cardCount = serviceCards.length;


    /* -----------------------------------------------------
       START AT TOP
       -----------------------------------------------------

       -90 degrees = top of the circle.
       ----------------------------------------------------- */

    const startAngle = -90;


    /* -----------------------------------------------------
       EVEN ANGLE DISTRIBUTION
       -----------------------------------------------------

       For 5 cards:

       360 / 5 = 72 degrees

       This automatically keeps the cards evenly spaced.
       ----------------------------------------------------- */

    const angleStep = 360 / cardCount;


    /* -----------------------------------------------------
       POSITION EVERY CARD
       ----------------------------------------------------- */

    serviceCards.forEach(function (card, index) {

        const angle =
            (
                startAngle +
                index * angleStep
            ) * Math.PI / 180;


        /* ---------------------------------------------
           X POSITION
           --------------------------------------------- */

        const x =
            Math.cos(angle) * radius;


        /* ---------------------------------------------
           Y POSITION
           --------------------------------------------- */

        const y =
            Math.sin(angle) * radius;


        /* ---------------------------------------------
           SEND VALUES TO CSS
           --------------------------------------------- */

        card.style.setProperty(
            "--card-x",
            `${x}px`
        );

        card.style.setProperty(
            "--card-y",
            `${y}px`
        );

    });

}


/* =========================================================
   INITIAL ORBIT POSITION
   ========================================================= */

requestAnimationFrame(function () {

    positionServiceCards();

});


/* =========================================================
   CLOSE SERVICE CARD
   ========================================================= */

function closeService() {

    serviceCards.forEach(function (card) {

        card.classList.remove("active");

    });


    activeCard = null;


    if (orbit) {

        orbit.classList.remove("has-active");

    }

}


/* =========================================================
   OPEN SERVICE CARD
   ========================================================= */

function openService(card) {

    if (!card) {
        return;
    }


    /* -----------------------------------------------------
       Prevent opening another card immediately after
       the close button was clicked.
       ----------------------------------------------------- */

    if (closeClicked) {
        return;
    }


    /* -----------------------------------------------------
       Close every other card
       ----------------------------------------------------- */

    serviceCards.forEach(function (item) {

        if (item !== card) {

            item.classList.remove("active");

        }

    });


    /* -----------------------------------------------------
       Activate selected card
       ----------------------------------------------------- */

    card.classList.add("active");

    activeCard = card;


    /* -----------------------------------------------------
       Tell orbit that a card is active
       ----------------------------------------------------- */

    if (orbit) {

        orbit.classList.add("has-active");

    }

}


/* =========================================================
   SERVICE CARD EVENTS
   ========================================================= */

serviceCards.forEach(function (card) {


    /* =====================================================
       DESKTOP HOVER
       ===================================================== */

    card.addEventListener(
        "mouseenter",
        function () {

            /* Mobile does not use hover */
            if (window.innerWidth <= 700) {
                return;
            }


            closeClicked = false;

            openService(card);

        }
    );


    /* =====================================================
       DESKTOP MOUSE LEAVE
       ===================================================== */

    card.addEventListener(
        "mouseleave",
        function (event) {

            /* Mobile does not use hover */
            if (window.innerWidth <= 700) {
                return;
            }


            /* ------------------------------------------------
               If mouse is moving to something inside the card,
               don't close it.
               ------------------------------------------------ */

            if (
                event.relatedTarget &&
                card.contains(event.relatedTarget)
            ) {

                return;

            }


            /* ------------------------------------------------
               Close only if this card is active.
               ------------------------------------------------ */

            if (
                card.classList.contains("active")
            ) {

                closeService();

            }

        }
    );


    /* =====================================================
       MOBILE CLICK
       ===================================================== */

    card.addEventListener(
        "click",
        function (event) {

            /* Desktop cards are hover controlled */
            if (window.innerWidth > 700) {
                return;
            }


            /* -----------------------------------------------
               Ignore close button
               ----------------------------------------------- */

            if (
                event.target.closest(".close-card")
            ) {

                return;

            }


            /* -----------------------------------------------
               Ignore detail/apply links
               ----------------------------------------------- */

            if (
                event.target.closest(".detail-link")
            ) {

                return;

            }


            /* -----------------------------------------------
               Don't reopen an already active card
               ----------------------------------------------- */

            if (
                card.classList.contains("active")
            ) {

                return;

            }


            closeClicked = false;

            openService(card);

        }
    );

});


/* =========================================================
   CLOSE BUTTONS
   ========================================================= */

closeButtons.forEach(function (button) {

    button.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            event.stopPropagation();


            /* -----------------------------------------------
               Prevent immediate reopening
               ----------------------------------------------- */

            closeClicked = true;


            /* -----------------------------------------------
               Close active card
               ----------------------------------------------- */

            closeService();

        }
    );

});


/* =========================================================
   ESCAPE KEY
   ========================================================= */

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {

            closeClicked = false;

            closeService();

        }

    }
);


/* =========================================================
   CLICK OUTSIDE ACTIVE SERVICE
   ========================================================= */

if (orbit) {

    orbit.addEventListener(
        "click",
        function (event) {

            /* Nothing to close */
            if (
                !orbit.classList.contains("has-active")
            ) {

                return;

            }


            /* -----------------------------------------------
               If the click was NOT inside a service card,
               close the active card.
               ----------------------------------------------- */

            if (
                !event.target.closest(".service-card")
            ) {

                closeClicked = false;

                closeService();

            }

        }
    );

}


/* =========================================================
   DETAIL / APPLY LINKS
   =========================================================
   
   Prevent clicking a link from triggering the parent
   service-card click event.
   ========================================================= */

detailLinks.forEach(function (link) {

    link.addEventListener(
        "click",
        function (event) {

            event.stopPropagation();

        }
    );

});


/* =========================================================
   THEME MANAGEMENT
   ========================================================= */

const savedTheme =
    localStorage.getItem("kizora-theme");


/* ---------------------------------------------------------
   Restore saved theme
   --------------------------------------------------------- */

if (
    savedTheme === "light" ||
    savedTheme === "dark"
) {

    root.setAttribute(
        "data-theme",
        savedTheme
    );

}


/* ---------------------------------------------------------
   Default theme
   --------------------------------------------------------- */

else {

    root.setAttribute(
        "data-theme",
        "dark"
    );

}


/* =========================================================
   THEME TOGGLE
   ========================================================= */

if (themeToggle) {

    themeToggle.addEventListener(
        "click",
        function () {

            const currentTheme =
                root.getAttribute("data-theme");


            const newTheme =
                currentTheme === "dark"
                    ? "light"
                    : "dark";


            /* ---------------------------------------------
               Update HTML theme
               --------------------------------------------- */

            root.setAttribute(
                "data-theme",
                newTheme
            );


            /* ---------------------------------------------
               Save theme
               --------------------------------------------- */

            localStorage.setItem(
                "kizora-theme",
                newTheme
            );

        }
    );

}


/* =========================================================
   HERO ANIMATION
   ========================================================= */

if (hero) {


    /* -----------------------------------------------------
       Start hero animation after page rendering
       ----------------------------------------------------- */

    requestAnimationFrame(
        function () {

            requestAnimationFrame(
                function () {

                    hero.classList.add(
                        "hero-animation-start"
                    );

                }
            );

        }
    );


    /* -----------------------------------------------------
       Mark animation as completed
       ----------------------------------------------------- */

    setTimeout(
        function () {

            hero.classList.add(
                "hero-animation-complete"
            );

        },
        2600
    );

}


/* =========================================================
   WINDOW RESIZE
   ========================================================= */

window.addEventListener(
    "resize",
    function () {


        /* -------------------------------------------------
           Determine current layout mode
           ------------------------------------------------- */

        const isDesktop =
            window.innerWidth > 700;


        /* -------------------------------------------------
           Recalculate card positions
           ------------------------------------------------- */

        positionServiceCards();


        /* -------------------------------------------------
           If the user crossed the desktop/mobile breakpoint,
           reset the active state.
           ------------------------------------------------- */

        if (
            isDesktop !== wasDesktop
        ) {

            closeClicked = false;

            closeService();

            wasDesktop = isDesktop;

        }

    }
);


/* =========================================================
   INITIAL STATE
   ========================================================= */

closeService();


/* =========================================================
   WINDOW LOAD
   =========================================================
   
   Recalculate after all images/fonts/layout elements have
   loaded. This prevents incorrect positions caused by the
   orbit dimensions changing after initial render.
   ========================================================= */

window.addEventListener(
    "load",
    function () {

        positionServiceCards();

    }
);