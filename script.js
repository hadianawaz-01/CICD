document.addEventListener("DOMContentLoaded", () => {
  // 1. Set minimum booking date to today
  const dateInput = document.getElementById("date");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.setAttribute("min", today);
  }

  // 2. Sticky Navbar shadow on scroll
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 30) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // 3. Click any Service Card to auto-select it in the booking form & scroll smoothly
  const serviceCards = document.querySelectorAll(".service-card");
  const serviceSelect = document.getElementById("service");

  serviceCards.forEach((card) => {
    card.classList.add("reveal");
    card.addEventListener("click", () => {
      const title = card.querySelector("h3").textContent.trim();
      for (let option of serviceSelect.options) {
        if (option.value.toLowerCase().includes(title.toLowerCase().split(" ")[0])) {
          serviceSelect.value = option.value;
          break;
        }
      }
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
      serviceSelect.focus();
    });
  });

  // 4. Smooth scroll reveal for sections
  const revealElements = document.querySelectorAll(".reveal, .about-grid, .booking-form");
  revealElements.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => observer.observe(el));

  // 5. Booking Form Submission with styled confirmation banner
  const bookingForm = document.getElementById("bookingForm");
  const messageEl = document.getElementById("formMessage");

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const service = serviceSelect.value;
    const date = dateInput.value;

    messageEl.textContent = `✨ Thank you, ${name}! Your ${service} appointment for ${date} is requested. We will message you shortly to confirm.`;
    messageEl.classList.add("success");

    bookingForm.reset();

    setTimeout(() => {
      messageEl.classList.remove("success");
    }, 8000);
  });
});
