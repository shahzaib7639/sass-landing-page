document.addEventListener("DOMContentLoaded", () => {
  const faqContainer = document.querySelector(".faq-content");
  if (!faqContainer) return;

  // Make headers focusable + set aria-expanded
  faqContainer.querySelectorAll(".faq-group-header").forEach((header) => {
    header.setAttribute("role", "button");
    header.setAttribute("tabindex", "0");
    const group = header.closest(".faq-group");
    if (group) {
      const body = group.querySelector(".faq-group-body");
      if (body) {
        header.setAttribute(
          "aria-expanded",
          body.classList.contains("open") ? "true" : "false"
        );
      }
    }
  });

  // Click handler
  faqContainer.addEventListener("click", (e) => {
    const groupHeader = e.target.closest(".faq-group-header");
    if (!groupHeader) return;
    toggleGroup(groupHeader);
  });

  // Keyboard support (Enter/Space)
  faqContainer.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const groupHeader = e.target.closest(".faq-group-header");
      if (!groupHeader) return;
      e.preventDefault();
      toggleGroup(groupHeader);
    }
  });

  function toggleGroup(groupHeader) {
    const group = groupHeader.closest(".faq-group");
    if (!group) return;

    const groupBody = group.querySelector(".faq-group-body");
    const icon = groupHeader.querySelector("i");
    if (!groupBody) return;

    const willOpen = !groupBody.classList.contains("open");

    // Open/close clicked
    if (willOpen) {
      groupBody.classList.add("open");
      if (icon) {
        icon.classList.remove("fa-plus");
        icon.classList.add("fa-minus");
      }
      groupHeader.setAttribute("aria-expanded", "true");
    } else {
      groupBody.classList.remove("open");
      if (icon) {
        icon.classList.remove("fa-minus");
        icon.classList.add("fa-plus");
      }
      groupHeader.setAttribute("aria-expanded", "false");
    }

    // Close others
    faqContainer.querySelectorAll(".faq-group").forEach((otherGroup) => {
      if (otherGroup === group) return;
      const otherBody = otherGroup.querySelector(".faq-group-body");
      const otherIcon = otherGroup.querySelector(".faq-group-header i");
      const otherHeader = otherGroup.querySelector(".faq-group-header");
      if (otherBody) otherBody.classList.remove("open");
      if (otherIcon) {
        otherIcon.classList.remove("fa-minus");
        otherIcon.classList.add("fa-plus");
      }
      if (otherHeader) otherHeader.setAttribute("aria-expanded", "false");
    });
  }
});

// Mobile Menu
document.addEventListener("DOMContentLoaded", () => {
  const hamburgerButton = document.querySelector(".hamburger-button");
  const mobileMenu = document.querySelector(".mobile-menu");

  document.getElementById("humburger-button").addEventListener("click", () => {
    document.getElementById("mobileMenu").classList.toggle("active");
  });
});
