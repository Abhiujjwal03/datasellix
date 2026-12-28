document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       MOBILE NAVIGATION
    ===================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.getElementById("navbar");

    if (menuToggle && navbar) {
        menuToggle.addEventListener("click", function () {
            const isOpen = navbar.classList.toggle("show");
            menuToggle.textContent = isOpen ? "✕" : "☰";
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navbar.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navbar.classList.remove("show");
                menuToggle.textContent = "☰";
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }


    /* =====================================
       HEADER SCROLL EFFECT
    ===================================== */

    const header = document.getElementById("header");

    function updateHeader() {
        if (header) {
            header.classList.toggle("scrolled", window.scrollY > 40);
        }
    }

    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();


    /* =====================================
       FOOTER YEAR
    ===================================== */

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* =====================================
       PORTFOLIO DASHBOARD IMAGE SLIDER
    ===================================== */

    const dashboardSlides = [
        {
            title: "Executive Sales Dashboard",
            image: "images/global-electronics-executive-dashboard.png",
            alt: "Global Electronics Executive Sales Dashboard"
        },
        {
            title: "Customer Analysis Dashboard",
            image: "images/global-electronics-customer-analysis.png",
            alt: "Global Electronics Customer Analysis Dashboard"
        }
    ];

    let currentSlide = 0;
    let slideTimer = null;

    const dashboardImage = document.getElementById("dashboardImage");
    const dashboardLink = document.getElementById("dashboardLink");
    const slideTitle = document.getElementById("slideTitle");
    const slideCount = document.getElementById("slideCount");
    const sliderDots = document.getElementById("sliderDots");
    const prevButton = document.getElementById("prevSlide");
    const nextButton = document.getElementById("nextSlide");

    function showSlide(index) {
        if (!dashboardImage || !dashboardLink || !slideTitle || !slideCount) {
            return;
        }

        currentSlide = (index + dashboardSlides.length) % dashboardSlides.length;
        const slide = dashboardSlides[currentSlide];

        dashboardImage.style.opacity = "0";

        const nextImage = new Image();

        nextImage.onload = function () {
            dashboardImage.src = slide.image;
            dashboardImage.alt = slide.alt;
            dashboardLink.href = slide.image;
            slideTitle.textContent = slide.title;
            slideCount.textContent = (currentSlide + 1) + " / " + dashboardSlides.length;
            dashboardImage.style.opacity = "1";
        };

        nextImage.onerror = function () {
            dashboardImage.style.opacity = "1";
            console.error("Could not load portfolio image:", slide.image);
        };

        nextImage.src = slide.image;

        if (sliderDots) {
            sliderDots.querySelectorAll(".slider-dot").forEach(function (dot, dotIndex) {
                dot.classList.toggle("active", dotIndex === currentSlide);
                dot.setAttribute("aria-pressed", String(dotIndex === currentSlide));
            });
        }
    }

    function stopAutoSlide() {
        if (slideTimer) {
            clearInterval(slideTimer);
            slideTimer = null;
        }
    }

    if (sliderDots) {
        sliderDots.innerHTML = "";

        dashboardSlides.forEach(function (slide, index) {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = "slider-dot";
            dot.setAttribute("aria-label", "Show " + slide.title);
            dot.setAttribute("aria-pressed", String(index === 0));

            dot.addEventListener("click", function () {
                stopAutoSlide();
                showSlide(index);
            });

            sliderDots.appendChild(dot);
        });
    }

    if (prevButton) {
        prevButton.addEventListener("click", function () {
            stopAutoSlide();
            showSlide(currentSlide - 1);
        });
    }

    if (nextButton) {
        nextButton.addEventListener("click", function () {
            stopAutoSlide();
            showSlide(currentSlide + 1);
        });
    }

    dashboardSlides.forEach(function (slide) {
        const image = new Image();
        image.src = slide.image;
    });

    showSlide(0);


    /* =====================================
       SCROLL REVEAL
    ===================================== */

    const revealElements = document.querySelectorAll(
        ".section-heading, .about-content, .service-card, .why-item, " +
        ".privacy-content, .global-copy, .global-points > div, .cta, .contact-box"
    );

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08 }
        );

        revealElements.forEach(function (element) {
            element.classList.add("reveal");
            observer.observe(element);
        });
    }

});
