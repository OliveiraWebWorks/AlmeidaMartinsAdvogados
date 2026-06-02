// MOBILE MENU - Martins & Almeida Advogados
// Ativar no final do HTML, antes de </body>:
// <script src="mobileMenu.js"></script>

(function () {
    "use strict";

    function initMobileMenu() {
        var header = document.querySelector("header");
        var menu = document.querySelector("#menu");
        var nav = document.querySelector("#menu nav");

        if (!header || !menu || !nav) return;
        if (document.querySelector("#mobile-menu-button")) return;

        var button = document.createElement("button");
        button.id = "mobile-menu-button";
        button.type = "button";
        button.setAttribute("aria-label", "Abrir menu");
        button.setAttribute("aria-expanded", "false");
        button.innerHTML = "<span></span><span></span><span></span>";

        var overlay = document.createElement("div");
        overlay.id = "mobile-menu-overlay";

        header.appendChild(button);
        document.body.appendChild(overlay);

        function openMenu() {
            menu.classList.add("mobile-menu-active");
            overlay.classList.add("mobile-menu-active");
            button.classList.add("menu-open");
            button.setAttribute("aria-label", "Fechar menu");
            button.setAttribute("aria-expanded", "true");
            document.body.classList.add("mobile-menu-locked");
        }

        function closeMenu() {
            menu.classList.remove("mobile-menu-active");
            overlay.classList.remove("mobile-menu-active");
            button.classList.remove("menu-open");
            button.setAttribute("aria-label", "Abrir menu");
            button.setAttribute("aria-expanded", "false");
            document.body.classList.remove("mobile-menu-locked");
        }

        function toggleMenu() {
            if (menu.classList.contains("mobile-menu-active")) {
                closeMenu();
            } else {
                openMenu();
            }
        }

        button.addEventListener("click", toggleMenu);
        overlay.addEventListener("click", closeMenu);

        nav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 768) {
                closeMenu();
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initMobileMenu);
    } else {
        initMobileMenu();
    }
})();
