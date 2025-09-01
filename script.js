// Handle form submission
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name && email && message) {
    document.getElementById("confirmationMessage").textContent =
      `Thank you, ${name}! Your message has been sent.`;
    
    // Optionally reset the form
    this.reset();
  } else {
    document.getElementById("confirmationMessage").textContent =
      "Please fill in all fields.";
  }
});
