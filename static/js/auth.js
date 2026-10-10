document.addEventListener("DOMContentLoaded", () => {
  const tl = gsap.timeline();

  tl.from(".login-left", {
    x: -80,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
  })

    .from(
      ".login-card",
      {
        x: 80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      },
      "-=.6",
    );

  // Input focus glow
  document.querySelectorAll(".input-group-custom input").forEach((input) => {
    input.addEventListener("focus", () => {
      gsap.to(input.parentElement, {
        scale: 1.02,
        duration: 0.2,
      });
    });

    input.addEventListener("blur", () => {
      gsap.to(input.parentElement, {
        scale: 1,
        duration: 0.2,
      });
    });
  });

  document.querySelectorAll(".login-btn,.google-btn").forEach((btn) => {
    btn.addEventListener("mouseenter", () => {
      gsap.to(btn, {
        scale: 1.02,
        duration: 0.2,
      });
    });

    btn.addEventListener("mouseleave", () => {
      gsap.to(btn, {
        scale: 1,
        duration: 0.2,
      });
    });
  });

  const cluster = document.querySelector(".preview-cluster");

  if (cluster) {
    document.addEventListener("mousemove", (e) => {
      const x = e.clientX / window.innerWidth - 0.5;

      const y = e.clientY / window.innerHeight - 0.5;

      gsap.to(cluster, {
        x: x * 18,

        y: y * 18,

        duration: 1,

        ease: "power2.out",
      });
    });

    // ==========================================
    // PASSWORD TOGGLE
    // ==========================================

    document.querySelectorAll(".password-toggle").forEach((button) => {
      button.addEventListener("click", () => {
        const input = button.parentElement.querySelector("input");

        const icon = button.querySelector("i");

        if (input.type === "password") {
          input.type = "text";

          icon.classList.remove("bi-eye");
          icon.classList.add("bi-eye-slash");
        } else {
          input.type = "password";

          icon.classList.remove("bi-eye-slash");
          icon.classList.add("bi-eye");
        }
      });
    });
  }

  // Close button
  document.querySelectorAll(".toast-close").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.parentElement.remove();
    });
  });

  
});
