/* ================= LOADING AWAL ================= */
window.addEventListener("load", () => {
    const loader = document.getElementById("loading");

    if (loader) {
        setTimeout(() => {
            loader.style.display = "none";
        }, 4000); // sesuai animasi loading 4s
    }
});


/* ================= PAGE TRANSITION ================= */

document.addEventListener("DOMContentLoaded", () => {

    const links = document.querySelectorAll("a[href]");

    links.forEach(link => {
        const href = link.getAttribute("href");

        // skip anchor internal (#) dan javascript
        if (
            href.startsWith("#") ||
            href.startsWith("javascript") ||
            href === ""
        ) return;

        link.addEventListener("click", function (e) {
            e.preventDefault();

            const loader = document.getElementById("loading");

            // Fade out halaman
            document.body.classList.add("fade-out");

            // Munculkan loader lagi
            if (loader) {
                loader.style.display = "flex";

                // reset animasi progress bar
                const progress = loader.querySelector(".loading-progress");
                if (progress) {
                    progress.style.animation = "none";
                    progress.offsetHeight; // trigger reflow
                    progress.style.animation = "loading 4s linear forwards";
                }
            }

            // pindah halaman setelah animasi
            setTimeout(() => {
                window.location.href = href;
            }, 1000);
        });
    });

});


/* ================= HAMBURGER ================= */

const sideMenu = document.getElementById("sideMenu");
const sideOverlay = document.getElementById("sideOverlay");
const closeMenu = document.getElementById("closeMenu");
const hamburger = document.querySelector(".hamburger");

function toggleMenu() {
    sideMenu.classList.toggle("active");
    sideOverlay.classList.toggle("active");
    hamburger.classList.toggle("open");
}

if (closeMenu) {
    closeMenu.addEventListener("click", toggleMenu);
}

if (sideOverlay) {
    sideOverlay.addEventListener("click", toggleMenu);
}


/* ================= CURSOR GLOW ================= */

const cursorGlow = document.getElementById("cursorGlow");

document.addEventListener("mousemove", (e) => {
    if (cursorGlow) {
        cursorGlow.style.left = e.clientX - 12 + "px";
        cursorGlow.style.top = e.clientY - 12 + "px";
    }
});


/* ================= SCROLL REVEAL ================= */

function revealOnScroll() {
    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach((el) => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);


/* ================= COUNTDOWN ================= */

const targetDate = new Date("2026-12-31T23:59:59").getTime();

const countdown = setInterval(() => {

    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
        clearInterval(countdown);
        document.getElementById("countdown-total").innerHTML = "Pendaftaran Ditutup";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (document.getElementById("days")) {
        document.getElementById("days").innerHTML = days;
        document.getElementById("hours").innerHTML = hours;
        document.getElementById("minutes").innerHTML = minutes;
        document.getElementById("seconds").innerHTML = seconds;
        document.getElementById("countdown-total").innerHTML =
            days + " Hari " + hours + " Jam " + minutes + " Menit " + seconds + " Detik";
    }

}, 1000);