
/* =================================
   A WISH SALON - VERSION 4.0
   ================================= */

// WHATSAPP NUMBER
// Owner se WhatsApp number verify karna zaroori hai.
const WHATSAPP_NUMBER = "919045642115";


/* =================================
   MOBILE NAVIGATION
   ================================= */

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", function () {
    const isOpen = nav.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("active");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// =================================
// BOOKING DATE
// =================================

const dateInput = document.getElementById("bookingDate");

function getLocalDate() {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

if (dateInput) {
  dateInput.min = getLocalDate();
}


// =================================
// WHATSAPP FUNCTION
// =================================

function openWhatsApp(message) {

  if (!/^91[0-9]{10}$/.test(WHATSAPP_NUMBER)) {
    alert("Salon WhatsApp number is not configured.");
    return;
  }

  const url =
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(message);

  window.open(url, "_blank");
}


// =================================
// BOOKING FORM
// =================================

const bookingForm = document.getElementById("bookingForm");
const formNote = document.getElementById("formNote");

if (bookingForm) {
  bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customerName")?.value.trim();
    const phone = document.getElementById("customerPhone")?.value.trim();
    const service = document.getElementById("service")?.value;
    const date = dateInput?.value;
    const time = document.getElementById("bookingTime")?.value;

    if (!name || !service || !date || !time) {
      alert("Please complete all booking fields.");
      return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    if (date < getLocalDate()) {
      alert("Please select today or a future date.");
      return;
    }

    const message =
      "HELLO A WISH SALON!\n\n" +
      "I would like to request an appointment.\n\n" +
      "Name: " + name + "\n" +
      "Phone: " + phone + "\n" +
      "Service: " + service + "\n" +
      "Date: " + date + "\n" +
      "Preferred Time: " + time + "\n\n" +
      "Please confirm availability.\n\n" +
      "Thank you!";

    if (formNote) {
      formNote.textContent =
        "Opening WhatsApp to send your booking request...";
    }

    openWhatsApp(message);
  });
}


// =================================
// DIRECT WHATSAPP BUTTON
// =================================

const directWhatsapp = document.getElementById("directWhatsapp");

if (directWhatsapp) {
  directWhatsapp.addEventListener("click", function(event) {

    event.preventDefault();

    openWhatsApp(
      "Hello A Wish Salon! I would like to enquire about your services."
    );
  });
}


// =================================
// GALLERY LIGHTBOX
// =================================

const galleryImages = document.querySelectorAll(".gallery-grid img");
const lightbox = document.getElementById("galleryLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

galleryImages.forEach(function(img) {
  img.addEventListener("click", function() {
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

function closeGalleryLightbox() {
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}

lightboxClose.addEventListener("click", closeGalleryLightbox);

lightbox.addEventListener("click", function(event) {
  if (event.target === lightbox) {
    closeGalleryLightbox();
  }
});

document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    closeGalleryLightbox();
  }
});


// =================================
// CURRENT YEAR
// =================================

const yearElement = document.querySelector(".footer small");

if (yearElement) {
  yearElement.textContent =
    "© " + new Date().getFullYear() + " A WISH SALON";
}


// =================================
// WEBSITE LOADED
// =================================

console.log("A WISH SALON website loaded successfully!");
