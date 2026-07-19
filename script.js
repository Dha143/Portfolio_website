// ==========================================
// Java Full Stack Developer Portfolio
// script.js
// ==========================================

$(document).ready(function () {

    // ===============================
    // Smooth Scrolling
    // ===============================
    $(".navbar a").on("click", function (e) {

        if (this.hash !== "") {

            e.preventDefault();

            const hash = this.hash;

            $("html, body").animate({

                scrollTop: $(hash).offset().top - 70

            }, 800);

        }

    });

    // ===============================
    // Navbar Background on Scroll
    // ===============================
    $(window).scroll(function () {

        if ($(this).scrollTop() > 50) {

            $(".navbar").addClass("shadow");

        } else {

            $(".navbar").removeClass("shadow");

        }

    });

    // ===============================
    // Back To Top Button
    // ===============================
    $(window).scroll(function () {

        if ($(this).scrollTop() > 300) {

            $("#backToTop").fadeIn();

        } else {

            $("#backToTop").fadeOut();

        }

    });

    $("#backToTop").click(function () {

        $("html, body").animate({

            scrollTop: 0

        }, 700);

    });

    // ===============================
    // Skill Bar Animation
    // ===============================
    $(".skill-bar").each(function () {

        let width = $(this).attr("data-width");

        $(this).animate({

            width: width

        }, 1800);

    });

    // ===============================
    // Scroll Reveal
    // ===============================
    function reveal() {

        $(".reveal").each(function () {

            let windowHeight = $(window).height();

            let top = this.getBoundingClientRect().top;

            if (top < windowHeight - 100) {

                $(this).addClass("active");

            }

        });

    }

    $(window).on("scroll", reveal);

    reveal();

});

// ==========================================
// Typing Animation
// ==========================================

const words = [

    "Java Full Stack Developer",

    "Spring Boot Developer",

    "Frontend Developer",

    "Backend Developer"

];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect() {

    if (!typing) return;

    let current = words[wordIndex];

    if (!deleting) {

        typing.textContent = current.substring(0, charIndex++);

        if (charIndex > current.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    } else {

        typing.textContent = current.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length)

                wordIndex = 0;

        }

    }

    setTimeout(typeEffect, deleting ? 60 : 120);

}

typeEffect();

// ==========================================
// Active Navbar Link
// ==========================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar .nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;
        const height = section.offsetHeight;

        if (pageYOffset >= top) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ==========================================
// Dark Mode
// ==========================================

const darkBtn = document.getElementById("darkMode");

if (darkBtn) {

    darkBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        localStorage.setItem(

            "theme",

            document.body.classList.contains("dark-mode")
                ? "dark"
                : "light"

        );

    });

}

if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark-mode");

}

// ==========================================
// Contact Form Validation
// ==========================================

const form = document.querySelector("form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const inputs = form.querySelectorAll("input, textarea");

        let valid = true;

        inputs.forEach(input => {

            if (input.value.trim() === "") {

                input.style.borderColor = "red";

                valid = false;

            } else {

                input.style.borderColor = "#198754";

            }

        });

        if (valid) {

            alert("Message sent successfully!");

            form.reset();

        }

    });

}

// ==========================================
// Loader
// ==========================================

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    if (loader) {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        }, 500);

    }

});

// ==========================================
// Console Message
// ==========================================

console.log("Welcome to Dhanush Karthikeyan Portfolio");