// Wait for the page to load before attaching interactive behavior.
document.addEventListener("DOMContentLoaded", () => {
    const themeToggle = document.getElementById("theme-toggle");
    const themeIcon = themeToggle.querySelector(".theme-icon");
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    const heroProjectsLink = document.querySelector(".hero-projects-link");
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");

    // Apply the saved theme, or use the system preference on the first visit.
    const savedTheme = localStorage.getItem("portfolio-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

    function applyTheme(theme) {
        const isDark = theme === "dark";
        document.body.classList.toggle("dark-mode", isDark);
        themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
        themeIcon.textContent = isDark ? "☀" : "☾";
        localStorage.setItem("portfolio-theme", theme);
    }

    applyTheme(initialTheme);

    themeToggle.addEventListener("click", () => {
        const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
        applyTheme(nextTheme);
    });

    // Open and close the mobile navigation menu.
    function closeMenu() {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 620) {
            closeMenu();
        }
    });

    // Smoothly scroll from the hero button to the projects section.
    heroProjectsLink.addEventListener("click", (event) => {
        event.preventDefault();
        document.getElementById("projects").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });

    // Validate each contact field and show clear inline errors.
    const validators = {
        name: (value) => value.trim().length >= 2 ? "" : "Please enter at least 2 characters.",
        email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? "" : "Please enter a valid email address.",
        message: (value) => value.trim().length >= 10 ? "" : "Please enter at least 10 characters."
    };

    function validateField(field) {
        const errorElement = document.getElementById(`${field.id}-error`);
        const errorMessage = validators[field.name](field.value);
        errorElement.textContent = errorMessage;
        field.classList.toggle("invalid", Boolean(errorMessage));
        field.setAttribute("aria-invalid", String(Boolean(errorMessage)));
        if (errorElement.id) {
            field.setAttribute("aria-describedby", errorElement.id);
        }
        return !errorMessage;
    }

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        formStatus.textContent = "";

        const fields = [...contactForm.querySelectorAll("input, textarea")];
        const isValid = fields.map(validateField).every(Boolean);

        if (!isValid) {
            formStatus.textContent = "Please check the highlighted fields.";
            fields.find((field) => field.classList.contains("invalid")).focus();
            return;
        }

        const submittedName = contactForm.elements.name.value.trim();
        formStatus.textContent = `Thanks, ${submittedName}! Your message has been received.`;
        contactForm.reset();
        fields.forEach((field) => {
            field.classList.remove("invalid");
            field.removeAttribute("aria-invalid");
            field.removeAttribute("aria-describedby");
        });
    });

    contactForm.querySelectorAll("input, textarea").forEach((field) => {
        field.addEventListener("blur", () => validateField(field));
        field.addEventListener("input", () => {
            if (field.classList.contains("invalid")) {
                validateField(field);
            }
        });
    });
});