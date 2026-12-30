// ========================================
// CHEKWUBEST GLOBAL CONCEPT LIMITED
// WEBSITE JAVASCRIPT
// ========================================


// WHATSAPP BUSINESS NUMBER
// Replace this with the company's real number.
// Example: 2348012345678
// Do not include +, spaces or dashes.
const companyWhatsApp = "2347069779891";


// ========================================
// MOBILE NAVIGATION
// ========================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  const isOpen = navLinks.classList.contains("active");
  const icon = menuToggle.querySelector("i");

  icon.className = isOpen ? "fas fa-xmark" : "fas fa-bars";

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );
});


// CLOSE MENU WHEN A LINK IS CLICKED

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");

    menuToggle.querySelector("i").className = "fas fa-bars";

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});


// ========================================
// AUTOMATIC FOOTER YEAR
// ========================================

const yearElement = document.getElementById("year");

yearElement.textContent = new Date().getFullYear();


// ========================================
// SCROLL REVEAL ANIMATION
// ========================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("show");

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    observer.observe(element);
  });

} else {

  revealElements.forEach(element => {
    element.classList.add("show");
  });

}


// ========================================
// CONTACT FORM - WHATSAPP
// ========================================

const contactForm = document.getElementById("contact-form");

const formMessage = document.getElementById("form-message");


contactForm.addEventListener("submit", function(event) {

  event.preventDefault();

  // GET FORM VALUES

  const name = document.getElementById("name").value.trim();

  const email = document.getElementById("email").value.trim();

  const service = document.getElementById("service").value;

  const message = document.getElementById("message").value.trim();


  // CHECK EMPTY FIELDS

  if (!name || !email || !service || !message) {

    formMessage.textContent = "Please complete all fields.";

    return;

  }


  // CHECK WHATSAPP NUMBER

  if (
    companyWhatsApp === "234XXXXXXXXXX" ||
    !/^234\d{10}$/.test(companyWhatsApp)
  ) {

    formMessage.textContent =
      "The company WhatsApp number has not been configured yet.";

    return;

  }


  // CREATE WHATSAPP MESSAGE

  const whatsappMessage = `
Hello CHEKWUBEST GLOBAL CONCEPT LIMITED.

I would like to make an enquiry.

Full Name: ${name}

Email Address: ${email}

Service Required: ${service}

Project Details:
${message}

I look forward to hearing from your team.
  `;


  // ENCODE MESSAGE

  const encodedMessage = encodeURIComponent(whatsappMessage);


  // CREATE WHATSAPP LINK

  const whatsappURL =
    `https://wa.me/${companyWhatsApp}?text=${encodedMessage}`;


  // OPEN WHATSAPP

  window.open(whatsappURL, "_blank", "noopener,noreferrer");


  // SUCCESS MESSAGE

  formMessage.textContent =
    "Your enquiry is ready. Complete sending it through WhatsApp.";

  contactForm.reset();

});