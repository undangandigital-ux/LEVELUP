
(function () {
    const STORAGE_KEY = "levelup-theme";

    const getPreferredTheme = () => {
        try {
            const savedTheme = localStorage.getItem(STORAGE_KEY);

            if (savedTheme === "dark" || savedTheme === "light") {
                return savedTheme;
            }
        } catch (error) {
            console.warn("Theme storage unavailable.");
        }

        return window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: light)").matches
            ? "light"
            : "dark";
    };

    const applyTheme = (theme) => {
        document.documentElement.setAttribute("data-theme", theme);

        const button = document.getElementById("themeToggle");

        if (button) {
            const isDark = theme === "dark";

            button.innerHTML = isDark ? "☀️" : "🌙";
            button.setAttribute(
                "aria-label",
                isDark ? "Aktifkan light mode" : "Aktifkan dark mode"
            );

            button.setAttribute(
                "title",
                isDark ? "Light Mode" : "Dark Mode"
            );
        }
    };

    // Terapkan tema ketika halaman dibuka
    let currentTheme = getPreferredTheme();
    applyTheme(currentTheme);

    // Jalankan setelah HTML selesai dimuat
    document.addEventListener("DOMContentLoaded", () => {
        const button = document.getElementById("themeToggle");

        if (!button) return;

        applyTheme(currentTheme);

        button.addEventListener("click", () => {
            currentTheme =
                currentTheme === "dark" ? "light" : "dark";

            applyTheme(currentTheme);

            try {
                localStorage.setItem(STORAGE_KEY, currentTheme);
            } catch (error) {
                console.warn("Cannot save theme preference.");
            }
        });
    });
})();
