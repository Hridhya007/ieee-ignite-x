// ======================================
// MOBILE MENU
// ======================================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("show-menu");

});

document.querySelectorAll(".nav-links a")
.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show-menu");

    });

});

}

// ======================================
// EVENT FILTERING
// ======================================

const filterButtons =
document.querySelectorAll("[data-filter]");

const eventCards =
document.querySelectorAll(".event-card");

filterButtons.forEach(button => {

button.addEventListener("click", () => {

    filterButtons.forEach(btn => {

        btn.classList.remove("active-filter");

    });

    button.classList.add("active-filter");

    const filter =
    button.dataset.filter;

    eventCards.forEach(card => {

        if (
            filter === "all" ||
            card.classList.contains(filter)
        ) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

});

});

// ======================================
// EVENT SEARCH
// ======================================

const searchInput =
document.getElementById("searchInput");

if (searchInput) {

searchInput.addEventListener("input", () => {

    const searchValue =
    searchInput.value.toLowerCase();

    eventCards.forEach(card => {

        const title =
        card.querySelector("h3")
        .textContent
        .toLowerCase();

        if (
            title.includes(searchValue)
        ) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

});

}

// ======================================
// FAQ ACCORDION
// ======================================

const faqQuestions =
document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {

question.addEventListener("click", () => {

    const currentItem =
    question.parentElement;

    document
    .querySelectorAll(".faq-item")
    .forEach(item => {

        if (item !== currentItem) {

            item.classList.remove("active");

        }

    });

    currentItem.classList.toggle("active");

});

});

// ======================================
// SCROLL REVEAL ANIMATION
// ======================================

const revealElements =
document.querySelectorAll(
".about-card, .event-card, .timeline-item, .faq-item"
);

function revealOnScroll() {

revealElements.forEach(element => {

    const windowHeight =
    window.innerHeight;

    const elementTop =
    element.getBoundingClientRect().top;

    const revealPoint = 100;

    if (
        elementTop <
        windowHeight - revealPoint
    ) {

        element.classList.add("show");

    }

});

}

window.addEventListener(
"scroll",
revealOnScroll
);

revealOnScroll();

// ======================================
// HERO BUTTON SMOOTH SCROLL
// ======================================

const heroButton =
document.querySelector(".cta-btn");

if(heroButton){


heroButton.addEventListener("click", (e) => {

    e.preventDefault();

    document
    .querySelector("#events")
    .scrollIntoView({
        behavior:"smooth"
    });

});

}

// ======================================
// ACTIVE NAVIGATION HIGHLIGHT
// ======================================

const sections =
document.querySelectorAll("section");

const navItems =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {


let current = "";

sections.forEach(section => {

    const sectionTop =
    section.offsetTop - 150;

    if (
        pageYOffset >= sectionTop
    ) {

        current = section.getAttribute("id");

    }

});

navItems.forEach(link => {

    link.classList.remove("active-nav");

    if (
        link.getAttribute("href") ===
        "#" + current
    ) {

        link.classList.add("active-nav");

    }

});

});
