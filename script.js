// querySelector finds the first element that matches a CSS selector.
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const year = document.querySelector("#year");
const revealItems = document.querySelectorAll(".reveal");
const signupForm = document.querySelector("#signup-form");
const emailInput = document.querySelector("#email");
const formMessage = document.querySelector("#form-message");

// This writes the current year into the footer automatically.
if (year) {
  year.textContent = new Date().getFullYear();
}

// This code opens and closes the menu on small screens.
if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    // classList.toggle adds the class if it is missing, and removes it if it exists.
    const menuIsOpen = siteNav.classList.toggle("is-open");

    // aria-expanded helps screen readers know whether the menu is open.
    navToggle.setAttribute("aria-expanded", String(menuIsOpen));
  });

  // When a nav link is clicked, close the mobile menu again.
  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// This form code checks the email and shows a message without refreshing the page.
if (signupForm && emailInput && formMessage) {
  signupForm.addEventListener("submit", (event) => {
    // preventDefault stops the browser from reloading the page after submit.
    event.preventDefault();

    // trim removes extra spaces from the beginning and end of the text.
    const emailValue = emailInput.value.trim();

    // This regular expression checks for a simple email format like name@email.com.
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailValue)) {
      formMessage.textContent = "Please enter a valid email address.";
      formMessage.classList.remove("success");
      formMessage.classList.add("error");
      return;
    }

    formMessage.textContent = `Thanks! We will send updates to ${emailValue}.`;
    formMessage.classList.remove("error");
    formMessage.classList.add("success");

    // reset clears the form field after a successful submit.
    signupForm.reset();
  });
}

// IntersectionObserver watches elements and reacts when they enter the screen.
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  // If the browser does not support IntersectionObserver, just show everything.
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
