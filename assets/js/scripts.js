
// =================================
// BEAUTY WITH ASEHLE
// Main JavaScript
// =================================

// Mobile navigation

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

}

// Automatically update footer year

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// =================================
// GALLERY FUNCTIONALITY
// =================================

// Gallery data
// Supabase images will be connected here later.

const galleryImages = [];

// HTML elements

const galleryGrid = document.getElementById("galleryGrid");
const galleryEmpty = document.getElementById("galleryEmpty");

const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");


// Display gallery images

function displayGallery(filter = "all") {

    if (!galleryGrid || !galleryEmpty) return;

    galleryGrid.innerHTML = "";

    const filteredImages = galleryImages.filter(image => {

        return filter === "all" || image.category === filter;

    });

    galleryEmpty.classList.toggle(
        "visible",
        filteredImages.length === 0
    );

    filteredImages.forEach(image => {

        const card = document.createElement("div");

        card.className = "gallery-card";

        const img = document.createElement("img");

        img.src = image.src;
        img.alt = image.title;
        img.loading = "lazy";

        const info = document.createElement("div");

        info.className = "gallery-card-info";

        const title = document.createElement("h3");
        title.textContent = image.title;

        const category = document.createElement("p");
        category.textContent = image.category;

        info.append(title, category);
        card.append(img, info);

        card.addEventListener("click", () => {

            openLightbox(image);

        });

        galleryGrid.appendChild(card);

    });

}


// Category filtering

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayGallery(button.dataset.filter);

    });

});


// Open image preview

function openLightbox(image) {

    if (!lightbox) return;

    lightboxImage.src = image.src;
    lightboxCaption.textContent = image.title;

    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");

}


// Close image preview

function closeLightbox() {

    if (!lightbox) return;

    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");

    lightboxImage.src = "";

}


if (lightboxClose) {

    lightboxClose.addEventListener("click", closeLightbox);

}


// Close when clicking outside the image

if (lightbox) {

    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });

}


// Close using Escape key

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeLightbox();
    }

});


// Initialise gallery

displayGallery();

/* ==============================
   CONTACT FORM
================================ */

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        formStatus.textContent =
            "Thank you for your enquiry. Online submissions are not active yet. Please contact the business directly once its contact details are added.";
        
        contactForm.reset();
    });
}

