// ================================
// MOBILE NAVBAR CLOSE
// ================================

const navLinks = document.querySelectorAll(".nav-link");

const navbarMenu = document.getElementById("navbarMenu");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navbarMenu.classList.contains("show")) {

            const navbarButton =
                document.querySelector(".navbar-toggler");

            navbarButton.click();

        }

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