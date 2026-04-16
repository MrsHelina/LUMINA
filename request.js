// WhatsApp submission handler
const form = document.getElementById("serviceRequestForm");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("clientName").value.trim();
    const phone = document.getElementById("clientPhone").value.trim();
    const email =
      document.getElementById("clientEmail").value.trim() || "Not provided";

    // Gather selected services
    const serviceCheckboxes = document.querySelectorAll(
      'input[name="service"]:checked',
    );
    let services = [];
    serviceCheckboxes.forEach((cb) => services.push(cb.value));
    const servicesStr = services.length ? services.join(", ") : "None selected";

    const otherDetails =
      document.getElementById("otherDetails").value.trim() || "N/A";
    const quantity =
      document.getElementById("quantity").value.trim() || "Not specified";
    const deadline =
      document.getElementById("deadline").value.trim() || "Not specified";
    const projectDetails = document
      .getElementById("projectDetails")
      .value.trim();

    // WhatsApp number
    const whatsappNumber = "233547184090";

    // Build message
    const message =
      `*New Service Request*%0A%0A` +
      `*Name:* ${encodeURIComponent(name)}%0A` +
      `*Phone:* ${encodeURIComponent(phone)}%0A` +
      `*Email:* ${encodeURIComponent(email)}%0A` +
      `*Services:* ${encodeURIComponent(servicesStr)}%0A` +
      `*Other details:* ${encodeURIComponent(otherDetails)}%0A` +
      `*Quantity:* ${encodeURIComponent(quantity)}%0A` +
      `*Deadline:* ${encodeURIComponent(deadline)}%0A` +
      `*Project description:* ${encodeURIComponent(projectDetails)}%0A%0A` +
      `(Files cannot be sent via WhatsApp; we'll request them after initial contact.)`;

    const url = `https://wa.me/${whatsappNumber}?text=${message}`;
    window.open(url, "_blank");
  });
}
