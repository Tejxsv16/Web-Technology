
// Common JavaScript: menu, theme, date/time, extra information and gallery.
document.addEventListener("DOMContentLoaded", function () {
    const menuButton = document.getElementById("menuToggle");
    const navigation = document.getElementById("mainNav");
    if (menuButton && navigation) {
        menuButton.addEventListener("click", function () {
            navigation.classList.toggle("open");
            menuButton.setAttribute("aria-expanded", navigation.classList.contains("open"));
        });
    }

    const themeButton = document.getElementById("themeToggle");
    const savedTheme = localStorage.getItem("gcetTheme");
    if (savedTheme === "dark") document.body.classList.add("dark-mode");
    function updateThemeButton() {
        if (themeButton) themeButton.textContent = document.body.classList.contains("dark-mode") ? "Light Mode" : "Dark Mode";
    }
    updateThemeButton();
    if (themeButton) {
        themeButton.addEventListener("click", function () {
            document.body.classList.toggle("dark-mode");
            const theme = document.body.classList.contains("dark-mode") ? "dark" : "light";
            localStorage.setItem("gcetTheme", theme);
            updateThemeButton();
        });
    }

    function showDateTime() {
        const now = new Date().toLocaleString();
        const footerDate = document.getElementById("dateTime");
        const homeDate = document.getElementById("homeDateTime");
        if (footerDate) footerDate.textContent = "Date and time: " + now;
        if (homeDate) homeDate.textContent = now;
    }
    showDateTime();
    setInterval(showDateTime, 1000);

    const infoButton = document.getElementById("infoButton");
    const extraInfo = document.getElementById("extraInfo");
    if (infoButton && extraInfo) {
        infoButton.addEventListener("click", function () {
            extraInfo.classList.toggle("hidden");
            infoButton.textContent = extraInfo.classList.contains("hidden") ? "Show More Information" : "Hide Information";
        });
    }

    const viewer = document.getElementById("imageViewer");
    const largeImage = document.getElementById("largeImage");
    const closeViewer = document.getElementById("closeViewer");
    document.querySelectorAll(".gallery-item img").forEach(function (image) {
        image.addEventListener("click", function () {
            if (viewer && largeImage) {
                largeImage.src = image.src;
                largeImage.alt = image.alt;
                viewer.classList.remove("hidden");
            }
        });
    });
    if (closeViewer && viewer) closeViewer.addEventListener("click", function () { viewer.classList.add("hidden"); });

    const backTop = document.getElementById("backToTop");
    if (backTop) backTop.addEventListener("click", function () { window.scrollTo({top: 0, behavior: "smooth"}); });
});
