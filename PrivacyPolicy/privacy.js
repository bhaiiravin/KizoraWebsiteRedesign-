// ==========================================================
// KIZORA — Theme Toggle + Smooth Scroll + Scroll To Top
// ==========================================================

document.addEventListener("DOMContentLoaded", function () {

    const root = document.documentElement;
    const toggleBtn = document.getElementById("themeToggle");
    const scrollTopBtn = document.querySelector(".scroll-to-top");


    // ======================================================
    // THEME INITIALIZATION
    // ======================================================

    const savedTheme = localStorageSafeGet("kizora-theme");

    // Default theme = DARK
    const initialTheme =
        savedTheme === "light" || savedTheme === "dark"
            ? savedTheme
            : "dark";

    root.setAttribute("data-theme", initialTheme);


    // ======================================================
    // THEME TOGGLE
    // ======================================================

    if (toggleBtn) {

        toggleBtn.addEventListener("click", function () {

            const currentTheme =
                root.getAttribute("data-theme") || "dark";

            const nextTheme =
                currentTheme === "dark"
                    ? "light"
                    : "dark";

            root.setAttribute("data-theme", nextTheme);

            localStorageSafeSet(
                "kizora-theme",
                nextTheme
            );

        });

    } else {

        console.warn(
            "Kizora: #themeToggle was not found."
        );

    }


    // ======================================================
    // SMOOTH NAVIGATION SCROLL
    // ======================================================

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (e) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target =
                document.querySelector(targetId);

            if (target) {

                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // ======================================================
    // SCROLL TO TOP
    // ======================================================

    if (scrollTopBtn) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 500) {

                scrollTopBtn.classList.add("show");

            } else {

                scrollTopBtn.classList.remove("show");

            }

        });


        scrollTopBtn.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // ======================================================
    // SAFE LOCAL STORAGE
    // ======================================================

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

            // Ignore localStorage errors

        }

    }

});