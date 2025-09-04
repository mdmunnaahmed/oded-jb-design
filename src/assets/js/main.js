"user strict";

// Active Path Active
var path = location.pathname.split("/");
var current = location.pathname.split("/")[path.length - 1];
$(".menu li a").each(function () {
	if ($(this).attr("href").indexOf(current) !== -1 && current != "") {
		$(this).addClass("active");
	}
});


document.addEventListener('DOMContentLoaded', () => {
  // Select the toggler and the mobile menu wrapper
  const toggler = document.querySelector('.toggler');
  const mobileMenuWrapper = document.querySelector('.mobile-menu-wrapper');

  // Add event listener for the toggler click
  toggler.addEventListener('click', () => {
    // Toggle the "active" class on both the toggler and the mobile menu wrapper
    toggler.classList.toggle('active');
    mobileMenuWrapper.classList.toggle('active');
  });
});
