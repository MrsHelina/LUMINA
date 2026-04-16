const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");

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
// WhatsApp form handler
const contactForm = document.querySelector(".contact-form form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = this.querySelector('input[name="name"]').value.trim();
    const phone = this.querySelector('input[name="tel"]').value.trim();
    const message = this.querySelector('textarea[name="message"]').value.trim();

    // Your WhatsApp number
    const whatsappNumber = "233547184090";

    const text = `Hello LUMINA,%0A%0A*Name:* ${encodeURIComponent(name)}%0A*Phone:* ${encodeURIComponent(phone)}%0A*Message:* ${encodeURIComponent(message)}`;

    const url = `https://wa.me/${whatsappNumber}?text=${text}`;

    window.open(url, "_blank");
    this.reset();
  });
}
