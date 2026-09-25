
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});


// ================================
// CLOSE MOBILE MENU AFTER CLICK
// ================================

const navItems = document.querySelectorAll("#navLinks a");

navItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});


// ================================
// SIMPLE SCROLL REVEAL
// ================================

const elements = document.querySelectorAll(
    ".section-heading, .skill-card, .project-card, .timeline-card, .info-card, .profile-card"
);


elements.forEach(function (element) {

    element.classList.add("reveal");

});


const observer = new IntersectionObserver(
    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);


elements.forEach(function (element) {

    observer.observe(element);

});
