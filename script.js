document.addEventListener("DOMContentLoaded", function () {

    // Mobile Navigation
    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.getElementById("navbar");

    if (menuToggle && navbar) {
        menuToggle.addEventListener("click", function () {
            navbar.classList.toggle("show");

            menuToggle.textContent =
                navbar.classList.contains("show") ? "✕" : "☰";
        });

        // Close menu after clicking a link
        document.querySelectorAll(".navbar a").forEach(link => {
            link.addEventListener("click", function () {
                navbar.classList.remove("show");
                menuToggle.textContent = "☰";
            });
        });
    }

    // Header Scroll Effect
    const header = document.querySelector(".header");

    if (header) {
        window.addEventListener("scroll", function () {
            header.classList.toggle("scrolled", window.scrollY > 50);
        });
    }

    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll(
        ".section-heading, .about-content, .service-card, .why-item, .project-card, .contact-box, .cta, .founder-info"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            observer.observe(element);
        });
    } else {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }

    // Automatic Footer Year
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});