
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // RUMAS WEBSITE CONFIGURATION
    // =====================================

    // নিজের WhatsApp Business Number বসাবে
    // Example: 919876543210
    const WHATSAPP_NUMBER = "919XXXXXXXXX";


    // =====================================
    // ELEMENTS
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    const searchToggle = document.getElementById("searchToggle");
    const searchBar = document.getElementById("searchBar");
    const searchInput = document.getElementById("searchInput");
    const searchClear = document.getElementById("searchClear");
    const searchEmpty = document.getElementById("searchEmpty");

    const modalBackdrop = document.getElementById("modalBackdrop");
    const modalClose = document.getElementById("modalClose");
    const modalTitle = document.getElementById("modalTitle");

    const quickForm = document.getElementById("quickForm");
    const requestType = document.getElementById("requestType");
    const quickItem = document.getElementById("quickItem");

    const enquiryForm = document.getElementById("enquiryForm");
    const formStatus = document.getElementById("formStatus");

    const year = document.getElementById("year");


    // =====================================
    // CURRENT YEAR
    // =====================================

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("show");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

            menuToggle.textContent = isOpen ? "✕" : "☰";

        });


        navigation.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navigation.classList.remove("show");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.textContent = "☰";

            });

        });

    }


    // =====================================
    // PRODUCT SEARCH
    // =====================================

    if (searchToggle && searchBar) {

        searchToggle.addEventListener("click", function () {

            searchBar.classList.toggle("show");

            if (searchBar.classList.contains("show")) {
                searchInput.focus();
            }

        });

    }


    function performSearch() {

        if (!searchInput) return;

        const searchText = searchInput.value
            .toLowerCase()
            .trim();

        const products = document.querySelectorAll(
            ".product-card[data-search]"
        );

        let visibleCount = 0;

        products.forEach(function (product) {

            const searchData = (
                product.dataset.search + " " +
                product.textContent
            ).toLowerCase();

            const matched = searchData.includes(searchText);

            product.style.display = matched ? "" : "none";

            if (matched) {
                visibleCount++;
            }

        });


        if (searchEmpty) {

            searchEmpty.hidden = visibleCount !== 0;

        }

    }


    if (searchInput) {

        searchInput.addEventListener("input", performSearch);

    }


    if (searchClear) {

        searchClear.addEventListener("click", function () {

            searchInput.value = "";

            performSearch();

            searchInput.focus();

        });

    }


    // =====================================
    // WHATSAPP FUNCTION
    // =====================================

    function sendWhatsApp(message) {

        if (
            !WHATSAPP_NUMBER ||
            WHATSAPP_NUMBER === "919XXXXXXXXX"
        ) {

            return false;

        }

        const url =
            "https://wa.me/" +
            WHATSAPP_NUMBER +
            "?text=" +
            encodeURIComponent(message);

        window.open(url, "_blank", "noopener,noreferrer");

        return true;

    }


    // =====================================
    // GENERAL ENQUIRY MODAL
    // =====================================

    function openEnquiryModal(item) {

        if (!modalBackdrop) return;

        if (modalTitle) {

            modalTitle.textContent = "Make an enquiry";

        }

        if (requestType) {

            requestType.value = item;

        }

        if (quickItem) {

            quickItem.value = item;

        }

        modalBackdrop.classList.add("show");

        modalBackdrop.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        setTimeout(function () {

            const quickName = document.getElementById("quickName");

            if (quickName) {
                quickName.focus();
            }

        }, 100);

    }


    function closeEnquiryModal() {

        if (!modalBackdrop) return;

        modalBackdrop.classList.remove("show");

        modalBackdrop.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

    }


    document.querySelectorAll("[data-open-form]").forEach(function (button) {

        button.addEventListener("click", function () {

            const item = button.getAttribute("data-open-form");

            openEnquiryModal(item);

        });

    });


    if (modalClose) {

        modalClose.addEventListener("click", closeEnquiryModal);

    }


    if (modalBackdrop) {

        modalBackdrop.addEventListener("click", function (event) {

            if (event.target === modalBackdrop) {

                closeEnquiryModal();

            }

        });

    }


    // =====================================
    // QUICK ENQUIRY FORM
    // =====================================

    if (quickForm) {

        quickForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!quickForm.reportValidity()) return;

            const name = document.getElementById("quickName").value.trim();

            const phone = document.getElementById("quickPhone").value.trim();

            const item = document.getElementById("quickItem").value.trim();

            const message = document.getElementById("quickMessage").value.trim();

            const whatsappMessage =
                "RUMAS WEBSITE ENQUIRY\n\n" +
                "Name: " + name + "\n" +
                "Mobile: " + phone + "\n" +
                "Product / Service: " + item + "\n" +
                "Message: " + message;

            const sent = sendWhatsApp(whatsappMessage);

            if (sent) {

                quickForm.reset();

                closeEnquiryModal();

            } else {

                alert(
                    "Please configure your WhatsApp Business Number in script.js before submitting enquiries."
                );

            }

        });

    }


    // =====================================
    // MAIN CONTACT FORM
    // =====================================

    if (enquiryForm) {

        enquiryForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!enquiryForm.reportValidity()) return;

            const name = document.getElementById("customerName").value.trim();

            const phone = document.getElementById("customerPhone").value.trim();

            const interest = document.getElementById("customerInterest").value;

            const message = document.getElementById("customerMessage").value.trim();


            const whatsappMessage =
                "RUMAS WEBSITE ENQUIRY\n\n" +
                "Name: " + name + "\n" +
                "Mobile: " + phone + "\n" +
                "Interested In: " + interest + "\n" +
                "Message: " + message;


            const sent = sendWhatsApp(whatsappMessage);

            if (sent) {

                if (formStatus) {

                    formStatus.textContent =
                        "WhatsApp enquiry opened successfully.";

                }

                enquiryForm.reset();

            } else {

                if (formStatus) {

                    formStatus.textContent =
                        "Please configure your WhatsApp Business Number in script.js before submitting.";

                }

            }

        });

    }


    // =====================================
    // LOGIN & SIGN UP MODAL
    // =====================================

    const authBackdrop = document.getElementById("authBackdrop");

    const authClose = document.getElementById("authClose");

    const authTitle = document.getElementById("authTitle");

    const authForm = document.getElementById("authForm");

    const authName = document.getElementById("authName");

    const authEmail = document.getElementById("authEmail");

    const authEmailLabel = document.getElementById("authEmailLabel");

    const authPhone = document.getElementById("authPhone");

    const authPassword = document.getElementById("authPassword");

    const authSubmit = document.getElementById("authSubmit");

    const authSwitch = document.getElementById("authSwitch");

    const authStatus = document.getElementById("authStatus");


    let authMode = "login";


    // =====================================
    // AUTH MODE CHANGE
    // =====================================

    function setAuthMode(mode) {

        authMode = mode;

        if (authMode === "login") {

            authTitle.textContent = "Welcome Back";

            authSubmit.textContent = "Login";

            authName.hidden = true;

            authName.required = false;

            authEmail.hidden = true;

            authEmail.required = false;

            if (authEmailLabel) {
                authEmailLabel.hidden = true;
            }

            authPhone.required = true;

            authSwitch.textContent = "Don't have an account? Sign Up";

        } else {

            authTitle.textContent = "Create Your Account";

            authSubmit.textContent = "Sign Up";

            authName.hidden = false;

            authName.required = true;

            authEmail.hidden = false;

            authEmail.required = true;

            if (authEmailLabel) {
                authEmailLabel.hidden = false;
            }

            authPhone.required = true;

            authSwitch.textContent = "Already have an account? Login";

        }

        if (authStatus) {
            authStatus.textContent = "";
        }

        authForm.reset();

    }


    // =====================================
    // OPEN LOGIN / SIGNUP
    // =====================================

    function openAuthModal(mode) {

        if (!authBackdrop) return;

        setAuthMode(mode);

        authBackdrop.classList.add("show");

        authBackdrop.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        if (navigation) {

            navigation.classList.remove("show");

        }

        if (menuToggle) {

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        }

    }


    function closeAuthModal() {

        if (!authBackdrop) return;

        authBackdrop.classList.remove("show");

        authBackdrop.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

    }


    // Login button
    document.querySelectorAll('[data-auth="login"]').forEach(function (button) {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            openAuthModal("login");

        });

    });


    // Signup button
    document.querySelectorAll('[data-auth="signup"]').forEach(function (button) {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            openAuthModal("signup");

        });

    });


    // Close button
    if (authClose) {

        authClose.addEventListener("click", closeAuthModal);

    }


    // Outside click
    if (authBackdrop) {

        authBackdrop.addEventListener("click", function (event) {

            if (event.target === authBackdrop) {

                closeAuthModal();

            }

        });

    }


    // Switch Login / Signup
    if (authSwitch) {

        authSwitch.addEventListener("click", function () {

            setAuthMode(
                authMode === "login" ? "signup" : "login"
            );

        });

    }


    // =====================================
    // AUTH FORM SUBMISSION
    // =====================================

    if (authForm) {

        authForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!authForm.reportValidity()) return;

            if (authStatus) {

                authStatus.textContent =
                    authMode === "login"
                        ? "Login interface is ready. Connect an authentication backend to enable account login."
                        : "Registration interface is ready. Connect an authentication backend to create accounts.";

            }

        });

    }


    // =====================================
    // ESC KEY CLOSE
    // =====================================

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeEnquiryModal();

            closeAuthModal();

            if (searchBar) {

                searchBar.classList.remove("show");

            }

            if (navigation) {

                navigation.classList.remove("show");

            }

            if (menuToggle) {

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.textContent = "☰";

            }

        }

    });


    // =====================================
    // RUMAS WEBSITE READY
    // =====================================

    console.log("RUMAS Website Loaded Successfully");

});
