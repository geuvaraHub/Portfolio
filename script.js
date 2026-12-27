const themeToggleBtn = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.setAttribute("data-theme", "dark");
    themeToggleBtn.textContent = "Light";
} else {
    document.body.removeAttribute("data-theme");
    themeToggleBtn.textContent = "Dark";
}

themeToggleBtn.addEventListener("click", () => {
    if (document.body.hasAttribute("data-theme")) {
        document.body.removeAttribute("data-theme");
        themeToggleBtn.textContent = "Dark";
        localStorage.setItem("theme", "light");
    } else {
        document.body.setAttribute("data-theme", "dark");
        themeToggleBtn.textContent = "Light";
        localStorage.setItem("theme", "dark");
    }
});

// Mobile menu
const menuBtn = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

function setMenu(open) {
    navLinks.classList.toggle("open", open);
    menuBtn.textContent = open ? "✕" : "☰";
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuBtn.addEventListener("click", () => {
    setMenu(!navLinks.classList.contains("open"));
});

// Close the menu after choosing a section
navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
});

// Contact form: open a Gmail draft with the typed details
document.getElementById("contact-form").addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("c-name").value.trim();
    const subject = document.getElementById("c-subject").value.trim();
    const message = document.getElementById("c-message").value.trim();

    const url = "https://mail.google.com/mail/?view=cm&fs=1" +
        "&to=geuvaraalbasheer@gmail.com" +
        "&su=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(message + "\n\nFrom: " + name);

    window.open(url, "_blank", "noopener");
});
