// ======================================================
//                MoodSync Toast System
// ======================================================

document.addEventListener("DOMContentLoaded", () => {

    const toasts = document.querySelectorAll(".mood-toast");

    toasts.forEach((toast) => {

        const closeBtn = toast.querySelector(".toast-close");

        let timer;

        // ==========================================
        // Remove Toast Animation
        // ==========================================

        function removeToast() {

            toast.style.transition =
                "all .4s cubic-bezier(.22,1,.36,1)";

            toast.style.opacity = "0";

            toast.style.transform =
                "translateX(120px) scale(.95)";

            setTimeout(() => {

                toast.remove();

            }, 400);

        }

        // ==========================================
        // Auto Remove
        // ==========================================

        function startTimer() {

            timer = setTimeout(removeToast, 4000);

        }

        startTimer();

        // ==========================================
        // Pause on Hover
        // ==========================================

        toast.addEventListener("mouseenter", () => {

            clearTimeout(timer);

            toast.style.animationPlayState = "paused";

        });

        toast.addEventListener("mouseleave", () => {

            startTimer();

            toast.style.animationPlayState = "running";

        });

        // ==========================================
        // Close Button
        // ==========================================

        closeBtn.addEventListener("click", removeToast);

    });

});