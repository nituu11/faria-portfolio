// ================= CONTACT FORM =================
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            formStatus.textContent = "Please fill in all fields.";
            return;
        }

        const subject = encodeURIComponent("Portfolio Contact Message");
        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        formStatus.textContent =
            "Opening your email app. Please send the message there.";

        window.location.href =
            "mailto:your-email@example.com?subject=" +
            subject + "&body=" + body;
    });
}
// ================= MOBILE MENU =================
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("active");

        menuBtn.textContent = isOpen ? "✕" : "☰";
        menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuBtn.textContent = "☰";
            menuBtn.setAttribute("aria-expanded", "false");
        });
    });
}
// ================= THEME TOGGLE =================
const themeBtn = document.querySelector(".theme-btn");

if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("light-theme");

        const isLight = document.body.classList.contains("light-theme");

        themeBtn.textContent = isLight ? "🌙" : "☀️";
        themeBtn.setAttribute(
            "aria-label",
            isLight ? "Switch to dark theme" : "Switch to light theme"
        );
    });
}
// ================= BACK TO TOP =================
const backToTop = document.getElementById("back-to-top");

if (backToTop) {
    window.addEventListener("scroll", function () {
        backToTop.classList.toggle("show", window.scrollY > 300);
    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// ================= 3D PROFILE TILT =================

document.addEventListener("DOMContentLoaded", function () {

    const stage = document.querySelector(".image-stage");
    const image = document.querySelector(".image-box");

    if (!stage || !image) return;

    const finePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    if (!finePointer.matches) return;

    const maxTilt = 10;

    stage.addEventListener("pointermove", function (event) {

        if (event.pointerType !== "mouse") return;

        const rect = stage.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        const rotateY = (x - 0.5) * maxTilt * 2;
        const rotateX = (0.5 - y) * maxTilt * 2;

        image.style.transform =
            `translateZ(20px) scale(1.04)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)`;

    });

    stage.addEventListener("pointerleave", function () {

        image.style.transform =
            "translateZ(0) scale(1) rotateX(0deg) rotateY(0deg)";

    });

});

/* =========================================
   CERTIFICATE POP-OUT MODAL INTERACTION
========================================= */

const certificateOverlay = document.getElementById("certificateOverlay");
const certificateModal = document.getElementById("certificateModal");

const certificatePDF = document.getElementById("certificatePDF");
const modalTitle = document.getElementById("modalCertificateTitle");

const closeCertificate = document.getElementById("certificateClose");
const closeCertificateBottom = document.getElementById("certificateCloseBottom");

const downloadCertificate = document.getElementById("certificateDownload");
const fullscreenCertificate = document.getElementById("certificateFullscreen");

const certificateButtons = document.querySelectorAll(".certificate-link");

let activeCertificateButton = null;


// =========================================
// OPEN CERTIFICATE
// =========================================

certificateButtons.forEach(button => {

    button.addEventListener("click", () => {

        const pdf = button.dataset.pdf;
        const title = button.dataset.title;

        if (!pdf) {
            console.error("Certificate PDF path is missing!");
            return;
        }

        activeCertificateButton = button;

        // Set certificate information
        certificatePDF.src = encodeURI(pdf);
        modalTitle.textContent = title || "Certificate";

        downloadCertificate.href = encodeURI(pdf);
        downloadCertificate.setAttribute("download", "");

        // Show overlay first
        certificateOverlay.classList.remove("closing");
        certificateOverlay.classList.add("active");

        certificateOverlay.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        // Calculate clicked button position
        requestAnimationFrame(() => {

            const buttonRect = button.getBoundingClientRect();
            const modalRect = certificateModal.getBoundingClientRect();

            const originX =
                buttonRect.left + buttonRect.width / 2 - modalRect.left;

            const originY =
                buttonRect.top + buttonRect.height / 2 - modalRect.top;

            certificateModal.style.setProperty(
                "--origin-x",
                `${originX}px`
            );

            certificateModal.style.setProperty(
                "--origin-y",
                `${originY}px`
            );

        });

    });

});


// =========================================
// CLOSE CERTIFICATE
// =========================================

function closeCertificateModal() {

    if (!certificateOverlay.classList.contains("active")) return;

    certificateOverlay.classList.add("closing");

    certificateOverlay.classList.remove("active");

    certificateOverlay.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
    }

    // Clear PDF after closing animation
    setTimeout(() => {

        certificatePDF.src = "";

        certificateOverlay.classList.remove("closing");

    }, 650);

}


// =========================================
// CLOSE BUTTONS
// =========================================

if (closeCertificate) {
    closeCertificate.addEventListener("click", closeCertificateModal);
}

if (closeCertificateBottom) {
    closeCertificateBottom.addEventListener("click", closeCertificateModal);
}


// =========================================
// CLICK OUTSIDE MODAL
// =========================================

if (certificateOverlay) {

    certificateOverlay.addEventListener("click", function(event) {

        if (event.target === certificateOverlay) {
            closeCertificateModal();
        }

    });

}


// =========================================
// ESCAPE KEY
// =========================================

document.addEventListener("keydown", function(event) {

    if (
        event.key === "Escape" &&
        certificateOverlay &&
        certificateOverlay.classList.contains("active")
    ) {
        closeCertificateModal();
    }

});


// =========================================
// FULLSCREEN
// =========================================

if (fullscreenCertificate) {

    fullscreenCertificate.addEventListener("click", function() {

        if (!document.fullscreenElement) {

            certificateModal.requestFullscreen().catch(error => {
                console.log("Fullscreen unavailable:", error);
            });

        } else {

            document.exitFullscreen().catch(() => {});

        }

    });

}