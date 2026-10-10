// ======================================================
// MoodSync Result Page
// ======================================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("MoodSync Result Loaded");

    // If GSAP isn't available, just skip animations.
    if (typeof gsap === "undefined") {
        return;
    }

    // Hero
    gsap.from(".result-hero", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power2.out"
    });

    // Grid
    gsap.from(".result-grid", {
        opacity: 0,
        y: 25,
        duration: 0.8,
        delay: 0.2,
        ease: "power2.out"
    });

    // Audio
    gsap.from(".audio-section", {
        opacity: 0,
        y: 20,
        duration: 0.7,
        delay: 0.4,
        ease: "power2.out"
    });

    // Buttons
    gsap.from(".result-buttons", {
        opacity: 0,
        y: 20,
        duration: 0.7,
        delay: 0.6,
        ease: "power2.out"
    });

});