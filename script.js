document.addEventListener("DOMContentLoaded", () => {
  // Set year dynamically
  document.getElementById("year").textContent = new Date().getFullYear();

  // Contact form submission handler
  const form = document.querySelector(".contact-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you for contacting us! We will get back to you soon.");
    form.reset();
  });
});
