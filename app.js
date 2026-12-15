
/* =========================================
   REBOOT CLUB - FUNCIONES
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTOS

    const header = document.getElementById("header");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const backToTop = document.getElementById("backToTop");

    const navItems = document.querySelectorAll(".nav-links a");

    // AÑO AUTOMÁTICO

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // MENÚ MÓVIL

    function closeMenu() {
        menuToggle.classList.remove("active");
        navLinks.classList.remove("open");
        document.body.classList.remove("menu-open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menú");
    }

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.classList.toggle("active", isOpen);
        document.body.classList.toggle("menu-open", isOpen);

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Cerrar menú" : "Abrir menú"
        );

    });

    navItems.forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });


    // HEADER Y BOTÓN VOLVER ARRIBA

    function handleScroll() {

        const scrollPosition = window.scrollY;

        if (scrollPosition > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

        if (scrollPosition > 500) {
            backToTop.classList.add("visible");
        } else {
            backToTop.classList.remove("visible");
        }

    }

    window.addEventListener("scroll", handleScroll, {
        passive: true
    });

    handleScroll();


    // VOLVER ARRIBA

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // ANIMACIONES DE APARICIÓN

    const revealElements = document.querySelectorAll(
        ".section-label, .intro-grid, .sts-heading, " +
        ".sts-description-grid, .sts-gallery, .sts-footer, " +
        ".section-heading, .feature-card, .features-note, " +
        ".vision-content, .development-grid, .collaboration-grid, " +
        ".studio-grid, .studio-image, .team-card, .news-card, " +
        ".contact-content"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, observerInstance) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observerInstance.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach(element => {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    // ENLACE ACTIVO SEGÚN LA SECCIÓN

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        const sectionId = entry.target.id;

                        navItems.forEach(link => {

                            link.classList.toggle(
                                "active",
                                link.getAttribute("href") === "#" + sectionId
                            );

                        });

                    }

                });

            },
            {
                rootMargin: "-30% 0px -60% 0px"
            }
        );

        sections.forEach(section => {
            sectionObserver.observe(section);
        });

    }

});
