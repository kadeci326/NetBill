 
// ==========================================
// NETBILL - FIXED DASHBOARD NAVIGATION
// ==========================================

(function () {
    "use strict";

    function initializeNavigation() {
        const menuButtons = document.querySelectorAll(
            ".sidebar [data-page]"
        );

        const pages = document.querySelectorAll(
            ".main-content .page"
        );

        function showPage(pageId) {
            const selectedPage = document.getElementById(pageId);

            if (!selectedPage || !selectedPage.classList.contains("page")) {
                return;
            }

            pages.forEach(function (page) {
                const isSelected = page.id === pageId;

                page.style.display = isSelected ? "block" : "none";
                page.classList.toggle("active", isSelected);
            });

            menuButtons.forEach(function (button) {
                const isSelected = button.dataset.page === pageId;

                button.classList.toggle("active", isSelected);

                if (isSelected) {
                    button.setAttribute("aria-current", "page");
                } else {
                    button.removeAttribute("aria-current");
                }
            });

            window.scrollTo(0, 0);
        }

        menuButtons.forEach(function (button) {
            button.addEventListener("click", function (event) {
                event.preventDefault();
                showPage(button.dataset.page);
            });
        });

        showPage("dashboard");
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initializeNavigation
        );
    } else {
        initializeNavigation();
    }
})();
