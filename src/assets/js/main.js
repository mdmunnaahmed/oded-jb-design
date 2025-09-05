"user strict";

document.addEventListener("DOMContentLoaded", () => {
  // Select the toggler and the mobile menu wrapper
  const toggler = document.querySelector(".toggler");
  const mobileMenuWrapper = document.querySelector(".mobile-menu-wrapper");

  // Add event listener for the toggler click
  toggler.addEventListener("click", () => {
    // Toggle the "active" class on both the toggler and the mobile menu wrapper
    toggler.classList.toggle("active");
    mobileMenuWrapper.classList.toggle("active");
  });
});

wow = new WOW({
  boxClass: "wow", // default
  animateClass: "animated", // default
  offset: 0, // default
  mobile: true, // default
  live: true, // default
});
wow.init();
