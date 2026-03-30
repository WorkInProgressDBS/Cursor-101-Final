// main.js
(function () {
    "use strict";

    function getCurrentPage() {
        var path = window.location.pathname || "";
        var parts = path.split("/");
        var page = parts[parts.length - 1] || "index.html";
        return page === "" ? "index.html" : page;
    }

    function setActiveMainNav() {
        var current = getCurrentPage();
        var navLinks = document.querySelectorAll("#main-nav .nav-btn");

        navLinks.forEach(link => link.classList.remove("active"));

        var onFeature = /^feature[123]\.html$/i.test(current);

        navLinks.forEach(function (link) {
            if (onFeature && link.getAttribute("href") === "feature1.html") {
                link.classList.add("active");
            } else if (link.getAttribute("href") === current) {
                link.classList.add("active");
            }
        });
    }

    function closeMobileNav(toggle, nav) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
    }

    function initMobileNav() {
        var toggle = document.getElementById("nav-toggle");
        var nav = document.getElementById("main-nav");

        if (!toggle || !nav) return;

        toggle.addEventListener("click", function () {
            var open = nav.classList.toggle("is-open");
            toggle.setAttribute("aria-expanded", open);
        });

        nav.querySelectorAll("a.nav-btn").forEach(link => {
            link.addEventListener("click", function () {
                if (window.innerWidth < 768) {
                    closeMobileNav(toggle, nav);
                }
            });
        });
    }

    /* =============================
       NEW INTERACTIVE FEATURES
    ============================== */

    // 1. Hero Fade-in
    function animateHero() {
        const hero = document.querySelector(".hero-banner img");
        if (!hero) return;

        hero.style.opacity = "0";
        hero.style.transform = "translateY(20px)";

        setTimeout(() => {
            hero.style.transition = "all 0.8s ease";
            hero.style.opacity = "1";
            hero.style.transform = "translateY(0)";
        }, 200);
    }

    // 2. Background Image (finance-bg)
    function applyBackground() {
        document.body.style.backgroundImage = "url('images/finance-bg.png')";
        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundAttachment = "fixed";
    }

    // 3. Logo Hover Effect (bee-logo)
    function animateLogo() {
        const logo = document.querySelector(".logo");
        if (!logo) return;

        logo.addEventListener("mouseenter", () => {
            logo.style.transform = "rotate(10deg) scale(1.1)";
            logo.style.transition = "0.3s ease";
        });

        logo.addEventListener("mouseleave", () => {
            logo.style.transform = "rotate(0deg) scale(1)";
        });
    }

    // 4. Scroll Reveal Animation
    function revealOnScroll() {
        const elements = document.querySelectorAll(
            ".col, .news-item, .form-group, .result-box"
        );

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";
                }
            });
        }, { threshold: 0.1 });

        elements.forEach(el => {
            el.style.opacity = "0";
            el.style.transform = "translateY(20px)";
            el.style.transition = "all 0.6s ease";
            observer.observe(el);
        });
    }

    /* =============================
       INIT
    ============================== */
    document.addEventListener("DOMContentLoaded", function () {
        setActiveMainNav();
        initMobileNav();

        // New features
        animateHero();
        animateLogo();
        revealOnScroll();
        applyBackground();
    });

})();