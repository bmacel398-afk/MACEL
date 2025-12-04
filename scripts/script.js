// scripts/script.js

document.addEventListener("DOMContentLoaded", () => {
    // Mobile Nav Toggle
    const toggle = document.querySelector(".nav-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (toggle && navLinks) {
        toggle.addEventListener("click", () => {
            navLinks.classList.toggle("open");
        });
    }

    // Initialize Swiper if present and the library is loaded
    if (typeof Swiper !== "undefined" && document.querySelector(".swiper")) {
        const swiper = new Swiper(".swiper", {
            effect: "coverflow",
            grabCursor: true,
            centeredSlides: true,
            slidesPerView: "auto",

            coverflowEffect: {
                rotate: 30,
                stretch: 0,
                depth: 200,
                modifier: 1,
                slideShadows: true,
            },

            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },

            on: {
                init: function () {
                    updateExploreButtonsOpacity();
                },
                slideChange: function () {
                    updateExploreButtonsOpacity();
                },
            },
        });

        function updateExploreButtonsOpacity() {
            document.querySelectorAll(".explore-btn").forEach((btn) => {
                btn.style.opacity = "0";
            });

            const activeBtn = document.querySelector(
                ".swiper-slide-active .explore-btn"
            );
            if (activeBtn) {
                setTimeout(() => {
                    activeBtn.style.opacity = "1";
                }, 150);
            }
        }
    }
});
