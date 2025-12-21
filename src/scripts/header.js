document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector(".header");
    const burger = document.querySelector(".header__burger");
    const mobileMenu = document.querySelector(".header__mobile-menu");
    const body = document.body;

    if (!header || !burger || !mobileMenu) return;

    const openMenu = () => {
        burger.setAttribute("aria-expanded", "true");
        burger.classList.add("header__burger--active");
        mobileMenu.classList.add("header__mobile-menu--active");
        body.classList.add("no-scroll");
    };

    const closeMenu = () => {
        burger.setAttribute("aria-expanded", "false");
        burger.classList.remove("header__burger--active");
        mobileMenu.classList.remove("header__mobile-menu--active");
        body.classList.remove("no-scroll");
    };

    burger.addEventListener("click", () => {
        const isExpanded = burger.getAttribute("aria-expanded") === "true";

        if (isExpanded) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
        const isClickInside = header.contains(e.target);
        const isMenuOpen = mobileMenu.classList.contains(
            "header__mobile-menu--active",
        );

        if (!isClickInside && isMenuOpen) {
            closeMenu();
        }
    });
});
