"use strict";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const joinForm = document.querySelector("#join-form");
const formMessage = document.querySelector("#form-message");
const fields = {
  name: document.querySelector("#full-name"),
  email: document.querySelector("#email"),
  department: document.querySelector("#department"),
  year: document.querySelector("#year")
};

if (menuButton && navigation) {
  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
    navigation.classList.remove("is-open");
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menuButton.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (menuButton.getAttribute("aria-expanded") === "true"
      && !navigation.contains(event.target)
      && !menuButton.contains(event.target)) {
      closeMenu();
    }
  });
}

const validationRules = {
  name: {
    error: "Enter your name (at least 2 characters).",
    isValid: (value) => value.trim().length >= 2
  },
  email: {
    error: "Enter a valid email address, like you@college.edu.",
    isValid: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
  },
  department: {
    error: "Choose your department.",
    isValid: (value) => value !== ""
  },
  year: {
    error: "Choose your year of study.",
    isValid: (value) => value !== ""
  }
};

function showFieldError(name, message) {
  const field = fields[name];
  const error = document.querySelector(`#${name}-error`);
  field.setAttribute("aria-invalid", message ? "true" : "false");
  error.textContent = message;
}

Object.keys(fields).forEach((name) => {
  fields[name].addEventListener("input", () => {
    const rule = validationRules[name];
    if (fields[name].getAttribute("aria-invalid") === "true" && rule.isValid(fields[name].value)) {
      showFieldError(name, "");
    }
  });
  fields[name].addEventListener("change", () => {
    const rule = validationRules[name];
    if (fields[name].getAttribute("aria-invalid") === "true" && rule.isValid(fields[name].value)) {
      showFieldError(name, "");
    }
  });
});

if (joinForm) {
  joinForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formMessage.hidden = true;
    formMessage.classList.remove("error-message");

    let firstInvalidField = null;
    Object.keys(fields).forEach((name) => {
      const rule = validationRules[name];
      const valid = rule.isValid(fields[name].value);
      showFieldError(name, valid ? "" : rule.error);
      if (!valid && !firstInvalidField) firstInvalidField = fields[name];
    });

    if (firstInvalidField) {
      formMessage.textContent = "A couple of details need your attention. Check the highlighted fields below.";
      formMessage.classList.add("error-message");
      formMessage.hidden = false;
      firstInvalidField.focus();
      return;
    }

    const firstName = fields.name.value.trim().split(/\s+/)[0];
    formMessage.textContent = `Thanks, ${firstName}! Your interest is noted in this demo. No information has been sent or stored.`;
    formMessage.hidden = false;
    joinForm.reset();
    Object.keys(fields).forEach((name) => showFieldError(name, ""));
    formMessage.focus();
  });
}

const yearElement = document.querySelector("#current-year");
if (yearElement) yearElement.textContent = String(new Date().getFullYear());
