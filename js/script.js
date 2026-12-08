(function () {
  "use strict";
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("primary-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      nav.classList.toggle("is-open", !isOpen);
    });

    nav.addEventListener("click", function (event) {
      if (event.target && event.target.tagName === "A") {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      }
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();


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

        formStatus.textContent =
          "Thank you for your message. Your enquiry has been sent successfully.";

        contactForm.reset();

      } catch (error) {
        formStatus.textContent =
          "Sorry, we couldn't send your message. Please try again or email whosgonewesttheroad@gmail.com directly.";
      }

      formStatus.hidden = false;
      submitButton.disabled = false;
      submitButton.textContent = "Send enquiry";
    });
  }

// Automatically update the copyright year
const copyrightYear = document.getElementById("copyright-year");

if (copyrightYear) {
    copyrightYear.textContent = new Date().getFullYear();
}

}());
