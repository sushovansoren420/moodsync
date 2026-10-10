// ======================================================
//                  MoodSync Dashboard
// ======================================================

document.addEventListener("DOMContentLoaded", () => {
  // ==================================================
  // Elements
  // ==================================================

  const uploadBox = document.getElementById("uploadBox");
  const imageInput = document.getElementById("imageInput");
  const browseBtn = document.getElementById("browseBtn");
  const uploadContent = document.getElementById("uploadContent");

  const previewContainer = document.getElementById("previewContainer");
  const previewImage = document.getElementById("previewImage");

  const changeImage = document.getElementById("changeImage");
  const generateBtn = document.getElementById("generateBtn");

  const uploadForm = document.getElementById("uploadForm");

  // ==================================================
  // Browse Button
  // ==================================================

  browseBtn.addEventListener("click", (e) => {
    e.stopPropagation();

    imageInput.click();
  });

  uploadBox.addEventListener("click", () => {
    if (!previewContainer.classList.contains("show")) {
      imageInput.click();
    }
  });

  // ==================================================
  // Image Selection
  // ==================================================

  imageInput.addEventListener("change", (e) => {
    const file = e.target.files[0];

    if (!file) return;

    loadPreview(file);
  });

  // ==================================================
  // Preview Loader
  // ==================================================

  function loadPreview(file) {
    const reader = new FileReader();

    reader.onload = function (event) {
      previewImage.src = event.target.result;

      uploadContent.classList.add("hide");

      previewContainer.classList.add("show");

      generateBtn.disabled = false;
    };

    reader.readAsDataURL(file);
  }

  // ==================================================
  // Change Image
  // ==================================================

  changeImage.addEventListener("click", (e) => {
    e.stopPropagation();

    imageInput.click();
  });

  // ==================================================
  // Drag & Drop
  // ==================================================

  ["dragenter", "dragover"].forEach((eventName) => {
    uploadBox.addEventListener(eventName, (e) => {
      e.preventDefault();

      uploadBox.style.borderColor = "#8B5CF6";

      uploadBox.style.transform = "scale(1.01)";
    });
  });

  ["dragleave", "drop"].forEach((eventName) => {
    uploadBox.addEventListener(eventName, (e) => {
      e.preventDefault();

      uploadBox.style.borderColor = "";

      uploadBox.style.transform = "";
    });
  });

  uploadBox.addEventListener("drop", (e) => {
    const file = e.dataTransfer.files[0];

    if (!file) return;

    imageInput.files = e.dataTransfer.files;

    loadPreview(file);
  });

  // ==================================================
  // AI Processing Overlay
  // ==================================================

  const processingOverlay = document.getElementById("processingOverlay");
  const processingStatus = document.getElementById("processingStatus");

  generateBtn.addEventListener("click", () => {
    processingOverlay.classList.add("show");

    document.body.style.overflow = "hidden";

    const messages = [
      "Analyzing your image...",
      "Extracting colors and lighting...",
      "Understanding emotions...",
      "Composing your soundtrack...",
      "Finalizing your masterpiece...",
    ];

    let index = 0;

    processingStatus.textContent = messages[index];

    const statusInterval = setInterval(() => {
      index++;

      if (index < messages.length) {
        processingStatus.textContent = messages[index];
      }
    }, 1600);

    setTimeout(() => {
      clearInterval(statusInterval);

      uploadForm.submit();
    }, 1800);
  });
  // ==================================================
  // Start Creating Scroll
  // ==================================================

  const startCreating = document.getElementById("startCreating");

  if (startCreating) {
    startCreating.addEventListener("click", function (e) {
      e.preventDefault();

      const yOffset = -110;

      const y =
        uploadBox.getBoundingClientRect().top + window.pageYOffset + yOffset;

      window.scrollTo({
        top: y,

        behavior: "smooth",
      });
    });
  }

  document.querySelectorAll(".btn-primary-custom").forEach((btn) => {
    btn.addEventListener("mouseenter", () => {
      gsap.to(btn, {
        boxShadow: "0 0 35px rgba(147,51,234,.5)",

        duration: 0.3,
      });
    });

    btn.addEventListener("mouseleave", () => {
      gsap.to(btn, {
        boxShadow: "0 0 0 rgba(0,0,0,0)",

        duration: 0.3,
      });
    });
  });
});
