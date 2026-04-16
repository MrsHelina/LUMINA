const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  // Optional: Animate hamburger to "X"
  const bars = menuToggle.querySelectorAll(".menu-bar");
  bars[0].style.transform = navLinks.classList.contains("active")
    ? "rotate(45deg) translate(7px, 7px)"
    : "";
  bars[1].style.opacity = navLinks.classList.contains("active") ? "0" : "1";
  bars[2].style.transform = navLinks.classList.contains("active")
    ? "rotate(-45deg) translate(7px, -7px)"
    : "";
});

// Close menu when a link is clicked
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    const bars = menuToggle.querySelectorAll(".menu-bar");
    bars[0].style.transform = "";
    bars[1].style.opacity = "1";
    bars[2].style.transform = "";
  });
});
