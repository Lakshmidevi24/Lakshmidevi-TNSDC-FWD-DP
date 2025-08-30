// Handle contact form submission
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const formMessage = document.getElementById('formMessage');
  formMessage.style.color = "#20b2aa";
  formMessage.textContent = "Thanks for reaching out! I'll get back to you soon.";
  this.reset();
});