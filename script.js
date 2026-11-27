const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Mobile menu
menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("show");
});

// Close menu when clicking a link
document.querySelectorAll("#navLinks a")
    .forEach(function (link) {

        link.addEventListener("click", function () {
            navLinks.classList.remove("show");
        });

    });

// Automatically display current year
document.getElementById("year").textContent =
    new Date().getFullYear();