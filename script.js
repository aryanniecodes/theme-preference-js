const toggleBtn = document.getElementById("themeToggle");
const media = window.matchMedia('(prefers-color-scheme: dark)');

// Apply theme
const setTheme = (theme) => {
    document.body.classList.toggle("dark", theme === "dark");
};

// Get initial theme (localStorage > system)
const getTheme = () => localStorage.getItem("theme") || (media.matches ? "dark" : "light");

// Load theme
setTheme(getTheme());

// Toggle theme
toggleBtn.addEventListener("click", () => {
    const newTheme = document.body.classList.contains("dark") ? "light" : "dark";
    localStorage.setItem("theme", newTheme);
    setTheme(newTheme);
});

// Sync with system (only if no manual preference)
media.addEventListener("change", (e) => {
    if (!localStorage.getItem("theme")) {
        setTheme(e.matches ? "dark" : "light");
    }
});