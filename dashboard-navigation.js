
// ==========================================
// NETBILL - DASHBOARD NAVIGATION
// ==========================================

(function () {
    "use strict";

    function initializeNavigation() {
        const menuButtons = document.querySelectorAll(
            ".sidebar [data-page]"
        );

        const pages = document.querySelectorAll(".main-content .page");

        if (!menuButtons.length || !pages.length) {
            console.warn("NetBill navigation elements were not found.");
            return;
        }

        function showPage(pageId) {
            const selectedPage = document.getElementById(pageId);

            if (!selectedPage || !selectedPage.classList.contains("page")) {
                return;
            }

            pages.forEach(function (page) {
                page.classList.toggle("active", page.id === pageId);
            });

            menuButtons.forEach(function (button) {
                const isActive = button.dataset.page === pageId;

                button.classList.toggle("active", isActive);

                if (isActive) {
                    button.setAttribute("aria-current", "page");
                } else {
                    button.removeAttribute("aria-current");
                }
            });
        }

        menuButtons.forEach(function (button) {
            button.addEventListener("click", function (event) {
                event.preventDefault();
                showPage(button.dataset.page);
            });
        });

        const activeButton = document.querySelector(
            ".sidebar [data-page].active"
        );

        const initialPage = activeButton
            ? activeButton.dataset.page
            : "dashboard";

        showPage(initialPage);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initializeNavigation);
    } else {
        initializeNavigation();
    }
})();
