
(function () {
  "use strict";

  // Mobile navigation
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("primary-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";

      toggle.setAttribute("aria-expanded", String(!isOpen));
      nav.classList.toggle("is-open", !isOpen);
    });

    nav.addEventListener("click", function (event) {
      if (event.target && event.target.closest("a")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      }
    });
  }

  // Automatically update copyright year
  var year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Contact form submission
  var contactForm = document.getElementById("contact-form");
  var formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async function (event) {
      event.preventDefault();

      if (!contactForm.reportValidity()) return;

      var submitButton = contactForm.querySelector(
        'button[type="submit"]'
      );

      if (!submitButton) return;

      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
      formStatus.hidden = true;

      try {
        var response = await fetch(contactForm.action, {
          method: "POST",
          body: new FormData(contactForm),
          headers: {
            "Accept": "application/json"
          }
        });

        if (!response.ok) {
          throw new Error("Submission failed");
        }

        // Redirect only after successful submission
        window.location.href = "thank-you.html";
        return;

      } catch (error) {
        formStatus.textContent =
          "Sorry, we couldn't send your message. Please try again or email whosgonewesttheroad@gmail.com directly.";

        formStatus.hidden = false;
        submitButton.disabled = false;
        submitButton.textContent = "Send enquiry";
      }
    });
  }

}());

