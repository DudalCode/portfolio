const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

const themeToggle = document.querySelector("#theme-toggle");
const savedTheme = localStorage.getItem("theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
const initialTheme = savedTheme || preferredTheme;

document.documentElement.dataset.theme = initialTheme;

if (themeToggle) {
    const updateThemeToggle = (theme) => {
        const nextTheme = theme === "dark" ? "light" : "dark";
        const label = `Activer le mode ${nextTheme === "dark" ? "sombre" : "clair"}`;

        themeToggle.setAttribute("aria-label", label);
        themeToggle.title = label;
        themeToggle.querySelector("span").textContent = theme === "dark" ? "☀" : "☾";
    };

    updateThemeToggle(initialTheme);

    themeToggle.addEventListener("click", () => {
        const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        document.documentElement.dataset.theme = nextTheme;
        localStorage.setItem("theme", nextTheme);
        updateThemeToggle(nextTheme);
    });
}

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", () => {
        window.addEventListener("pagehide", () => contactForm.reset(), { once: true });
    });
}
