/* ==========================================================
   TIMELINE SPHERE & PROXIMITY HIGHLIGHT
========================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const section = document.querySelector(".about-timeline");
    const stage = document.querySelector(".timeline-stage");
    const content = document.querySelector(".timeline-content");
    const path = document.querySelector("#timelineCurve");
    const sphere = document.querySelector("#timelineSphere");
    const achievements = [...document.querySelectorAll(".timeline-point")];
    const heading = document.querySelector("#aboutHeading");

    // Header Entrance Animation Stagger
    if (heading) {
        setTimeout(() => heading.classList.add("is-loaded"), 150);
    }

    if (!section || !stage || !content || !path || !sphere) return;

    let pathLength = path.getTotalLength();
    const achievementProgress = [0.12, 0.32, 0.52, 0.72, 0.92];

    let targetProgress = 0;
    let sphereProgress = 0;
    let frameId = null;

    function getScrollProgress() {
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        const scrollDistance = Math.max(section.offsetHeight - window.innerHeight, 1);
        return Math.min(1, Math.max(0, (window.scrollY - sectionTop) / scrollDistance));
    }

    function getPathPosition(progress) {
        const point = path.getPointAtLength(pathLength * progress);
        const screenPoint = new DOMPoint(point.x, point.y).matrixTransform(path.getScreenCTM());
        const contentBounds = content.getBoundingClientRect();

        return {
            left: screenPoint.x - contentBounds.left,
            top: screenPoint.y - contentBounds.top
        };
    }

    function updateCamera(progress, cachedPosition = null) {
        const pathPosition = cachedPosition || getPathPosition(progress);
        const viewportHeight = window.innerHeight;
        const maxOffset = Math.max(0, content.offsetHeight - viewportHeight);
        const focusY = viewportHeight * 0.5;
        const cameraOffset = Math.min(maxOffset, Math.max(0, pathPosition.top - focusY));

        content.style.transform = `translate3d(0, ${-cameraOffset}px, 0)`;
    }

    function placeAchievements() {
        achievements.forEach((achievement, index) => {
            const position = getPathPosition(achievementProgress[index]);
            achievement.style.left = `${position.left}px`;
            achievement.style.top = `${position.top}px`;
        });
    }

    /*
     * PROXIMITY HIGHLIGHT LOGIC:
     * Point glows when sphere is within strict distance.
     */
    function updateHighlights(progress) {
        const proximityRadius = 0.035;

        achievementProgress.forEach((checkpoint, index) => {
            const distance = Math.abs(progress - checkpoint);
            if (distance <= proximityRadius) {
                achievements[index].classList.add("is-active");
            } else {
                achievements[index].classList.remove("is-active");
            }
        });
    }

    function render() {
        const smoothing = 0.18;
        sphereProgress += (targetProgress - sphereProgress) * smoothing;

        if (Math.abs(targetProgress - sphereProgress) < 0.0005) {
            sphereProgress = targetProgress;
        }

        const spherePosition = getPathPosition(sphereProgress);

        updateCamera(sphereProgress, spherePosition);

        sphere.style.left = `${spherePosition.left}px`;
        sphere.style.top = `${spherePosition.top}px`;

        updateHighlights(sphereProgress);

        if (Math.abs(targetProgress - sphereProgress) >= 0.0005) {
            frameId = window.requestAnimationFrame(render);
        } else {
            frameId = null;
        }
    }

    function updateTimeline() {
        targetProgress = getScrollProgress();
        if (frameId === null) {
            frameId = window.requestAnimationFrame(render);
        }
    }

    window.addEventListener("scroll", updateTimeline, { passive: true });

    window.addEventListener("resize", () => {
        pathLength = path.getTotalLength();
        sphereProgress = targetProgress = getScrollProgress();
        updateCamera(sphereProgress);
        placeAchievements();
        updateHighlights(sphereProgress);
    });

    placeAchievements();
    updateTimeline();
});

/* ==========================================================
   SCROLL ENTRANCE OBSERVER (VISION, MISSION & LEADERSHIP)
========================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const animatedElements = document.querySelectorAll("[data-animate]");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                }
            });
        }, { threshold: 0.18 });

        animatedElements.forEach((el) => observer.observe(el));
    } else {
        animatedElements.forEach((el) => el.classList.add("is-visible"));
    }
});

/* ==========================================================
   VISION & MISSION — SCROLL JOURNEY (EARLIER TRIGGER)
========================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const section = document.querySelector(".vision-mission");
    const vision = document.querySelector('[data-purpose="vision"]');
    const mission = document.querySelector('[data-purpose="mission"]');

    if (!section || !vision || !mission) return;

    function updatePurposeJourney() {
        const viewportHeight = window.innerHeight;
        const rect = section.getBoundingClientRect();

        // Starts trigger when section passes 25% of the screen height
        const triggerPoint = viewportHeight * 0.25;
        const progress = (triggerPoint - rect.top) / rect.height;

        if (progress < 0.35) {
            vision.classList.add("purpose-active");
            vision.classList.remove("purpose-inactive", "purpose-faded");

            mission.classList.remove("purpose-active", "purpose-revealed");
            mission.classList.add("purpose-inactive");
        } else {
            vision.classList.remove("purpose-active");
            vision.classList.add("purpose-inactive", "purpose-faded");
/* ==========================================================
   TIMELINE SPHERE & PROXIMITY HIGHLIGHT (SMOOTH 4K & MOBILE PACING)
========================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const section = document.querySelector(".about-timeline");
    const stage = document.querySelector(".timeline-stage");
    const content = document.querySelector(".timeline-content");
    const path = document.querySelector("#timelineCurve");
    const sphere = document.querySelector("#timelineSphere");
    const achievements = [...document.querySelectorAll(".timeline-point")];
    const heading = document.querySelector("#aboutHeading");

    if (heading) {
        setTimeout(() => heading.classList.add("is-loaded"), 150);
    }

    if (!section || !stage || !content || !path || !sphere) return;

    let pathLength = path.getTotalLength();
    const achievementProgress = [0.12, 0.30, 0.48, 0.66, 0.84];

    let targetProgress = 0;
    let sphereProgress = 0;

    function getScrollProgress() {
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        const scrollDistance = Math.max(section.offsetHeight - window.innerHeight, 1);
        return Math.min(1, Math.max(0, (window.scrollY - sectionTop) / scrollDistance));
    }

    function getPathPosition(progress) {
        // MOBILE / TABLET LINEAR TIMELINE (<= 1024px)
        if (window.innerWidth <= 1024) {
            const firstPoint = achievements[0];
            const lastPoint = achievements[achievements.length - 1];

            if (!firstPoint || !lastPoint) return { left: 52, top: 0 };

            const firstIcon = firstPoint.querySelector(".achievement-icon");
            const lastIcon = lastPoint.querySelector(".achievement-icon");

            const iconX = firstPoint.offsetLeft + firstIcon.offsetLeft + (firstIcon.offsetWidth / 2);
            const startY = firstPoint.offsetTop + firstIcon.offsetTop + (firstIcon.offsetHeight / 2);
            const endY = lastPoint.offsetTop + lastIcon.offsetTop + (lastIcon.offsetHeight / 2);
            const currentY = startY + (endY - startY) * progress;

            return { left: iconX, top: currentY };
        }

        // DESKTOP / 4K ACCURATE SVG PATH POSITION (> 1024px)
        const point = path.getPointAtLength(pathLength * progress);
        const cTM = path.getScreenCTM();
        if (!cTM) return { left: 0, top: 0 };

        const screenPoint = new DOMPoint(point.x, point.y).matrixTransform(cTM);
        const contentBounds = content.getBoundingClientRect();

        return {
            left: screenPoint.x - contentBounds.left,
            top: screenPoint.y - contentBounds.top
        };
    }

    function updateCamera(progress, position) {
        if (window.innerWidth <= 1024) {
            content.style.transform = "none";
            return;
        }

        const viewportHeight = window.innerHeight;
        const maxOffset = Math.max(0, content.offsetHeight - viewportHeight);
        const focusY = viewportHeight * 0.5;
        const cameraOffset = Math.min(maxOffset, Math.max(0, position.top - focusY));

        content.style.transform = `translate3d(0, ${-cameraOffset}px, 0)`;
    }

    function placeAchievements() {
        if (window.innerWidth <= 1024) return;

        achievements.forEach((achievement, index) => {
            const position = getPathPosition(achievementProgress[index]);
            achievement.style.left = `${position.left}px`;
            achievement.style.top = `${position.top}px`;
        });
    }

    function updateHighlights(progress) {
        const proximityRadius = 0.035;

        achievementProgress.forEach((checkpoint, index) => {
            const distance = Math.abs(progress - checkpoint);
            if (distance <= proximityRadius) {
                achievements[index].classList.add("is-active");
            } else {
                achievements[index].classList.remove("is-active");
            }
        });
    }

    // Continuous 60fps/120fps render loop for ultra-smooth 4K easing
    function renderLoop() {
        targetProgress = getScrollProgress();

        // Smooth Lerp Easing: 0.08 provides silky smooth momentum (no snappiness)
        const smoothing = window.innerWidth <= 1024 ? 0.15 : 0.08;
        sphereProgress += (targetProgress - sphereProgress) * smoothing;

        const spherePosition = getPathPosition(sphereProgress);

        updateCamera(sphereProgress, spherePosition);

        sphere.style.left = `${spherePosition.left}px`;
        sphere.style.top = `${spherePosition.top}px`;

        updateHighlights(sphereProgress);

        requestAnimationFrame(renderLoop);
    }

    window.addEventListener("resize", () => {
        pathLength = path.getTotalLength();
        placeAchievements();
    });

    placeAchievements();
    requestAnimationFrame(renderLoop);
});

/* ==========================================================
   SCROLL ENTRANCE OBSERVER
========================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const animatedElements = document.querySelectorAll("[data-animate]");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                }
            });
        }, { threshold: 0.18 });

        animatedElements.forEach((el) => observer.observe(el));
    } else {
        animatedElements.forEach((el) => el.classList.add("is-visible"));
    }
});

/* ==========================================================
   VISION & MISSION SCROLL JOURNEY
========================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const section = document.querySelector(".vision-mission");
    const vision = document.querySelector('[data-purpose="vision"]');
    const mission = document.querySelector('[data-purpose="mission"]');

    if (!section || !vision || !mission) return;

    function updatePurposeJourney() {
        const viewportHeight = window.innerHeight;
        const rect = section.getBoundingClientRect();
        const triggerPoint = viewportHeight * 0.25;
        const progress = (triggerPoint - rect.top) / rect.height;

        if (progress < 0.35) {
            vision.classList.add("purpose-active");
            vision.classList.remove("purpose-inactive", "purpose-faded");

            mission.classList.remove("purpose-active", "purpose-revealed");
            mission.classList.add("purpose-inactive");
        } else {
            vision.classList.remove("purpose-active");
            vision.classList.add("purpose-inactive", "purpose-faded");

            mission.classList.add("purpose-active", "purpose-revealed");
            mission.classList.remove("purpose-inactive");
        }
    }

    window.addEventListener("scroll", updatePurposeJourney, { passive: true });
    window.addEventListener("resize", updatePurposeJourney);
    updatePurposeJourney();
});

/* ==========================================================
   THEME TOGGLE
========================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const root = document.documentElement;
    const themeToggle = document.querySelector("#themeToggle");

    const savedTheme = localStorage.getItem("kizora-theme");
    const initialTheme = savedTheme === "light" ? "light" : "dark";

    root.setAttribute("data-theme", initialTheme);

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const currentTheme = root.getAttribute("data-theme");
            const nextTheme = currentTheme === "dark" ? "light" : "dark";
            localStorage.setItem("kizora-theme", nextTheme);
            root.setAttribute("data-theme", nextTheme);
        });
    }
});
            mission.classList.add("purpose-active", "purpose-revealed");
            mission.classList.remove("purpose-inactive");
        }
    }

    window.addEventListener("scroll", updatePurposeJourney, { passive: true });
    window.addEventListener("resize", updatePurposeJourney);
    updatePurposeJourney();
});

/* ==========================================================
   THEME TOGGLE
========================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const root = document.documentElement;
    const themeToggle = document.querySelector("#themeToggle");

    const savedTheme = localStorage.getItem("kizora-theme");
    const initialTheme = savedTheme === "light" ? "light" : "dark";

    root.setAttribute("data-theme", initialTheme);

    function updateThemeUI(theme) {
        root.setAttribute("data-theme", theme);
    }

    updateThemeUI(initialTheme);

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const currentTheme = root.getAttribute("data-theme");
            const nextTheme = currentTheme === "dark" ? "light" : "dark";
            localStorage.setItem("kizora-theme", nextTheme);
            updateThemeUI(nextTheme);
        });
    }
});