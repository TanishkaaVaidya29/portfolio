const hamburger = document.getElementById('hamburger');
const menu = document.querySelector('.menu');

hamburger.addEventListener('click', function () {
  const hamIcon = this.querySelector('.hamburger-icon');
  const crossIcon = this.querySelector('.cross-icon');

  // Check current visibility of menu instead of icon
  if (menu.style.display === "block") {
    // Hide menu
    menu.style.display = "none";
    crossIcon.style.display = "none";
    hamIcon.style.display = "inline-block";
  } else {
    // Show menu
    menu.style.display = "block";
    crossIcon.style.display = "inline-block";
    hamIcon.style.display = "none";
  }
});
