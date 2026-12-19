
/* =====================================
   1. SELECT HTML ELEMENTS
===================================== */

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("nav");
const navigationLinks = document.querySelectorAll(".nav-link");

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

const contactDialog =
    document.getElementById("contact-dialog");

const openContactFormButton =
    document.getElementById("open-contact-form");

const closeContactFormButton =
    document.getElementById("close-contact-form");
/* =====================================
   2. THEME MANAGEMENT
===================================== */

function updateThemeIcon() {

    const currentTheme =
        document.documentElement.dataset.theme;

    themeIcon.textContent =
        currentTheme === "dark" ? "☾" : "☀";

}

updateThemeIcon();


themeToggle.addEventListener("click", () => {

    const currentTheme =
        document.documentElement.dataset.theme;

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    document.documentElement.dataset.theme = newTheme;

    localStorage.setItem("theme", newTheme);

    updateThemeIcon();

});



/* =====================================
   3. MOBILE NAVIGATION
===================================== */

function closeMenu() {

    navigation.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
    );

    menuToggle.textContent = "☰";

}


// Toggle mobile menu

menuToggle.addEventListener("click", () => {

    const isOpen =
        navigation.classList.contains("active");

    if (isOpen) {
        closeMenu();
    } else {

        navigation.classList.add("active");

        menuToggle.setAttribute("aria-expanded", "true");

        menuToggle.setAttribute(
            "aria-label",
            "Close navigation menu"
        );

        menuToggle.textContent = "✕";

    }

});


// Close menu when a link is clicked

navigation.querySelectorAll(".nav-link").forEach((link) => {

    link.addEventListener("click", closeMenu);

});


// Close menu using Escape key

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeMenu();
    }

});

/* =====================================
   CONTACT FORM MODAL
===================================== */


/* =====================================
   CONTACT FORM MODAL
===================================== */

// Check whether all required elements exist

console.log("Contact modal elements:", {
    dialog: contactDialog,
    openButton: openContactFormButton,
    closeButton: closeContactFormButton
});


if (
    contactDialog &&
    openContactFormButton &&
    closeContactFormButton
) {

    // OPEN MODAL

    openContactFormButton.addEventListener("click", () => {

        console.log("Opening contact form...");

        if (!contactDialog.open) {
            contactDialog.showModal();
        }

        const nameInput = document.getElementById("name");

        nameInput?.focus();

    });


    // CLOSE MODAL

    closeContactFormButton.addEventListener("click", () => {

        contactDialog.close();

    });


    // CLOSE WHEN CLICKING OUTSIDE THE FORM

    contactDialog.addEventListener("click", (event) => {

        if (event.target === contactDialog) {

            contactDialog.close();

        }

    });

} else {

    console.error(
        "Contact modal elements are missing. Check your HTML IDs."
    );

}





/* =====================================
   4. SCROLL REVEAL ANIMATION
===================================== */

// Select elements that should animate

const revealElements = document.querySelectorAll(
    ".section-heading, .service-card, .process-card, .contact-content, .contact-invite-card"
);


// Add reveal class

revealElements.forEach((element) => {

    element.classList.add("reveal");

});


// Create Intersection Observer

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        (entries, observerInstance) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observerInstance.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );


    revealElements.forEach((element) => {

        observer.observe(element);

    });

} else {

    revealElements.forEach((element) => {

        element.classList.add("visible");

    });

}



/* =====================================
   5. CONTACT FORM VALIDATION
===================================== */

if (contactForm && formStatus) {

    contactForm.addEventListener("submit", async (event) => {

        // Prevent default browser form submission
        event.preventDefault();

        const name = document
            .getElementById("name")
            .value.trim();

        const email = document
            .getElementById("email")
            .value.trim();

        const message = document
            .getElementById("message")
            .value.trim();


        // 1. Check empty fields

        if (!name || !email || !message) {

            formStatus.textContent =
                "Please fill in all the fields.";

            return;

        }

        const namePattern = /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u;
        if (!namePattern.test(name)) {
            formStatus.textContent =
        "Name must contain letters only. Numbers and special characters are not allowed.";
        return;
    }

        // 2. Validate email

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            formStatus.textContent =
                "Please enter a valid email address.";

            return;

        }


        // 3. Validate message length

        if (message.length < 10) {

            formStatus.textContent =
                "Message must contain at least 10 characters.";

            return;

        }


        // 4. Check Web3Forms access key

        const accessKey = contactForm
            .querySelector('[name="access_key"]')
            .value.trim();

        if (
            !accessKey ||
            accessKey === "YOUR_ACCESS_KEY_HERE"
        ) {

            formStatus.textContent =
                "Validation successful! Web3Forms setup is pending.";

            return;

        }


        // 5. Submit form

        const formData = new FormData(contactForm);

        const submitButton =
            contactForm.querySelector(".submit-btn");

        try {

            submitButton.disabled = true;

            submitButton.textContent = "Sending...";

            formStatus.textContent =
                "Sending your message...";


            const response = await fetch(
                "https://api.web3forms.com/submit",
                {
                    method: "POST",
                    body: formData
                }
            );

            const result = await response.json();


            if (response.ok && result.success) {

                formStatus.textContent =
                    "Your message was sent successfully!";

                contactForm.reset();

            } else {

                formStatus.textContent =
                    result.message ||
                    "Unable to send your message.";

            }

        } catch (error) {

            console.error("Contact form error:", error);

            formStatus.textContent =
                "Network error. Please try again.";

        } finally {

            submitButton.disabled = false;

            submitButton.innerHTML =
                'Send Message <span>→</span>';

        }

    });

}



/* =====================================
   6. DYNAMIC COPYRIGHT YEAR
===================================== */
const currentYearElement =
    document.getElementById("current-year");

if (currentYearElement) {
    currentYearElement.textContent =
        new Date().getFullYear();
}