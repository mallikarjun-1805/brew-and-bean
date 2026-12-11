
// ==================================
// BREW & BEAN - JAVASCRIPT
// ==================================


// 1. MOBILE NAVIGATION

function toggleMenu() {

    const nav = document.getElementById("navLinks");

    if (nav) {
        nav.classList.toggle("show");
    }

}


// 2. AUTOMATIC FOOTER YEAR

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


// 3. MENU FILTERS

function filterMenu(category) {

    const items = document.querySelectorAll(".menu-item");
    const buttons = document.querySelectorAll(".filter-btn");

    buttons.forEach(function(button) {

        button.classList.remove("active");

        if (button.dataset.category === category) {
            button.classList.add("active");
        }

    });

    items.forEach(function(item) {

        if (
            category === "all" ||
            item.dataset.category === category
        ) {

            item.style.display = "flex";

        } else {

            item.style.display = "none";

        }

    });

}


// 4. RESERVATION FORM - WHATSAPP

const reservationForm =
    document.getElementById("reservationForm");

if (reservationForm) {

    reservationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!reservationForm.checkValidity()) {
            reservationForm.reportValidity();
            return;
        }

        const name =
            document.getElementById("customerName").value.trim();

        const date =
            document.getElementById("bookingDate").value;

        const time =
            document.getElementById("bookingTime").value;

        const guests =
            document.getElementById("guests").value;


        const message =
            "Hello Brew & Bean! I would like to enquire about a table reservation.\n\n" +
            "Name: " + name +
            "\nDate: " + date +
            "\nTime: " + time +
            "\nNumber of Guests: " + guests +
            "\n\nPlease let me know if a table is available.";


        // Cafe owner's authorised WhatsApp number

        const CAFE_WHATSAPP = "919270754631";


        const whatsappURL =
            "https://wa.me/" +
            CAFE_WHATSAPP +
            "?text=" +
            encodeURIComponent(message);


        window.open(whatsappURL, "_blank");

    });

}


// 5. CONTACT FORM - DEMO

const contactForm =
    document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        alert(
            "Thank you! This is currently a demo contact form. Real message delivery will be configured before launch."
        );

        contactForm.reset();

    });

}
