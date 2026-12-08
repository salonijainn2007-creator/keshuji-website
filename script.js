// Mobile menu: show or hide the links
const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");
menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");
});

// Menu page filter: show only the chosen category
const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll("#menu-grid .card");
for (const button of filterButtons) {
    button.addEventListener("click", function (e) {
        const category = e.currentTarget.getAttribute("value");
        for (const card of menuCards) {
            if (category === "all" || card.classList.contains(category)) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        }
        for (const other of filterButtons) {
            other.classList.remove("active");
        }
        e.currentTarget.classList.add("active");
    });
}

// Home page: show one review at a time, change every 5 seconds
const reviews = document.querySelectorAll(".review");
let current = 0;
if (reviews.length > 0) {
    setInterval(function () {
        reviews[current].classList.add("hidden");
        current = (current + 1) % reviews.length;
        reviews[current].classList.remove("hidden");
    }, 5000);
}

// Contact page: thank-you note when the form is sent
const contactForm = document.querySelector("#contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", function () {
        document.querySelector("#form-note").textContent = "Thank you! Your email app will open to send the inquiry.";
    });
}
