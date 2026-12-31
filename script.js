// Prevent selecting past dates
const dateInput = document.getElementById("date");
const today = new Date().toISOString().split("T")[0];
dateInput.setAttribute("min", today);

// Handle form submission
document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const service = document.getElementById("service").value;
  const date = document.getElementById("date").value;
  const messageEl = document.getElementById("formMessage");

  messageEl.textContent = `Thank you, ${name}! Your request for ${service} on ${date} has been received. We will text you shortly to confirm.`;
  this.reset();
});
