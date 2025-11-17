// ===================================
// Mobile Menu Toggle
// ===================================
const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
const nav = document.querySelector(".nav");

if (mobileMenuToggle) {
  mobileMenuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");
    mobileMenuToggle.classList.toggle("active");
  });

  // Close menu when clicking on a link
  const navLinks = document.querySelectorAll(".nav a");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
      mobileMenuToggle.classList.remove("active");
    });
  });
}

// ===================================
// Carousel Functionality
// ===================================
function moveCarousel(carouselId, direction) {
  const carousel = document.getElementById(carouselId);
  const items = carousel.querySelectorAll(".carousel-item");
  let currentIndex = 0;

  // Find current active item
  items.forEach((item, index) => {
    if (item.classList.contains("active")) {
      currentIndex = index;
    }
  });

  // Remove active class from current item
  items[currentIndex].classList.remove("active");

  // Calculate new index
  let newIndex = currentIndex + direction;

  // Wrap around if necessary
  if (newIndex >= items.length) {
    newIndex = 0;
  } else if (newIndex < 0) {
    newIndex = items.length - 1;
  }

  // Add active class to new item
  items[newIndex].classList.add("active");
}

// Auto-rotate carousels
function autoRotateCarousel(carouselId, interval = 5000) {
  setInterval(() => {
    moveCarousel(carouselId, 1);
  }, interval);
}

// Start auto-rotation for both carousels
autoRotateCarousel("dishesCarousel", 4000);
autoRotateCarousel("reviewsCarousel", 6000);

// ===================================
// Smooth Scrolling for Navigation
// ===================================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const headerOffset = 100;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  });
});

// ===================================
// Form Handling with EmailJS
// ===================================
const cateringForm = document.getElementById("cateringForm");
const formMessage = document.getElementById("formMessage");

if (cateringForm) {
  cateringForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(cateringForm);
    const data = {};
    formData.forEach((value, key) => {
      data[key] = value;
    });

    // Validate form (basic validation)
    if (
      !data.name ||
      !data.email ||
      !data.phone ||
      !data.eventDate ||
      !data.eventLocation ||
      !data.numberOfPeople
    ) {
      showFormMessage("Please fill in all required fields.", "error");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      showFormMessage("Please enter a valid email address.", "error");
      return;
    }

    // Phone validation (basic)
    const phoneRegex = /^[\d\s\-\(\)]+$/;
    if (!phoneRegex.test(data.phone)) {
      showFormMessage("Please enter a valid phone number.", "error");
      return;
    }

    // Check if event date is in the future and at least 24 hours from now
    const eventDate = new Date(data.eventDate);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (eventDate < tomorrow) {
      showFormMessage(
        "Please provide at least 24 hours notice for catering orders.",
        "error"
      );
      return;
    }

    // Show loading state
    const submitBtn = cateringForm.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.textContent;
    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    // Send email using EmailJS
    // SETUP REQUIRED: Replace YOUR_SERVICE_ID, YOUR_TEMPLATE_ID, and YOUR_PUBLIC_KEY
    // See EMAILJS_SETUP.md for detailed instructions

    emailjs
      .send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        {
          to_email: "cranberriestn@gmail.com",
          from_name: data.name,
          from_email: data.email,
          phone: data.phone,
          event_date: data.eventDate,
          event_location: data.eventLocation,
          number_of_people: data.numberOfPeople,
          food_items: data.foodItems || "Not specified",
          reply_to: data.email,
        },
        "YOUR_PUBLIC_KEY"
      )
      .then(
        function (response) {
          console.log("SUCCESS!", response.status, response.text);
          showFormMessage(
            "Thank you for your catering request! We will contact you within 2 business days.",
            "success"
          );
          cateringForm.reset();

          // Reset button
          submitBtn.textContent = originalBtnText;
          submitBtn.disabled = false;
        },
        function (error) {
          console.log("FAILED...", error);
          showFormMessage(
            "Sorry, there was an error sending your request. Please call us at (423) 282-8765.",
            "error"
          );

          // Reset button
          submitBtn.textContent = originalBtnText;
          submitBtn.disabled = false;
        }
      );
  });
}

function showFormMessage(message, type) {
  formMessage.textContent = message;
  formMessage.className = `form-message ${type}`;

  // Scroll to message
  formMessage.scrollIntoView({ behavior: "smooth", block: "nearest" });

  // Hide message after 10 seconds for success, 5 for error
  const timeout = type === "success" ? 10000 : 5000;
  setTimeout(() => {
    formMessage.style.display = "none";
    formMessage.className = "form-message";
  }, timeout);
}

// ===================================
// Header Scroll Effect
// ===================================
let lastScroll = 0;
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 100) {
    header.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.15)";
  } else {
    header.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
  }

  lastScroll = currentScroll;
});

// ===================================
// Set minimum date for event date picker
// ===================================
const eventDateInput = document.getElementById("eventDate");
if (eventDateInput) {
  // Set minimum date to tomorrow (24 hours from now)
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];
  eventDateInput.setAttribute("min", minDate);
}

// ===================================
// Add animation on scroll
// ===================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe sections for fade-in animation
document.querySelectorAll("section").forEach((section) => {
  section.style.opacity = "0";
  section.style.transform = "translateY(20px)";
  section.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(section);
});

// ===================================
// Keyboard navigation for carousels
// ===================================
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") {
    // Move all carousels to previous
    moveCarousel("dishesCarousel", -1);
    moveCarousel("reviewsCarousel", -1);
  } else if (e.key === "ArrowRight") {
    // Move all carousels to next
    moveCarousel("dishesCarousel", 1);
    moveCarousel("reviewsCarousel", 1);
  }
});

// ===================================
// Console Message
// ===================================
console.log(
  "%cWelcome to Cranberries Cafe!",
  "color: #8B1538; font-size: 20px; font-weight: bold;"
);
console.log(
  "%cFresh, healthy food made with love in Johnson City, TN",
  "color: #1B5E20; font-size: 14px;"
);
