'use strict';

// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }

// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });

// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }
  });
}

// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {
    const targetPage = this.textContent.trim().toLowerCase();

    // First, remove active from ALL pages and ALL nav links
    for (let j = 0; j < pages.length; j++) {
      pages[j].classList.remove("active");
    }
    for (let k = 0; k < navigationLinks.length; k++) {
      navigationLinks[k].classList.remove("active");
    }

    // Then activate the matching page and this nav link
    for (let j = 0; j < pages.length; j++) {
      if (pages[j].dataset.page.toLowerCase() === targetPage) {
        pages[j].classList.add("active");
        this.classList.add("active");
        window.scrollTo(0, 0);
        break;
      }
    }
  });
}

// typing effect
const words = [
  " Frontend Developer",
  " Backend Developer",
  " Full Stack Engineer"
];

const typingElement = document.querySelector(".typing-text");
let wordIndex = 0;
let charIndex = 0;

function typeWord() {
  if (charIndex < words[wordIndex].length) {
    typingElement.textContent += words[wordIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeWord, 100);
  } else {
    setTimeout(() => {
      typingElement.textContent = "";
      charIndex = 0;
      wordIndex = (wordIndex + 1) % words.length;
      typeWord();
    }, 1500);
  }
}

window.addEventListener("DOMContentLoaded", () => {
  typingElement.textContent = "";
  typeWord();
});

// hire me button
const hireBtns = document.querySelectorAll("[data-hire-btn]");
const contactPage = document.querySelector("[data-page='contact']");

hireBtns.forEach((btn) => {
  btn.addEventListener("click", function () {
    for (let i = 0; i < pages.length; i++) {
      pages[i].classList.remove("active");
      navigationLinks[i].classList.remove("active");
    }
    contactPage.classList.add("active");

    for (let i = 0; i < navigationLinks.length; i++) {
      if (navigationLinks[i].innerHTML.toLowerCase() === "contact") {
        navigationLinks[i].classList.add("active");
      }
    }

    window.scrollTo(0, 0);
  });
});

document.addEventListener("submit", async function (e) {
  if (!e.target.matches("[data-form]")) return; // only handle our contact form
  e.preventDefault();

  const targetForm = e.target;
  const btn = targetForm.querySelector("[data-form-btn]");

  const fullname = targetForm.querySelector('[name="fullname"]').value.trim();
  const email = targetForm.querySelector('[name="email"]').value.trim();
  const message = targetForm.querySelector('[name="message"]').value.trim();

  if (!fullname || !email || !message) {
    showNotification("Please fill in all fields.", "error");
    return;
  }

  btn.setAttribute("disabled", "");
  btn.querySelector("span").textContent = "Sending...";

  try {
    const response = await fetch("https://my-portfolio-back-g4se.onrender.com/api/contact/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: fullname,
        email: email,
        message: message
      })
    });

    if (response.ok) {
      showNotification("Message sent successfully! ✅", "success");
      targetForm.reset();
      btn.setAttribute("disabled", "");
    } else {
      const error = await response.text();
      showNotification("Failed to send: " + error, "error");
      btn.removeAttribute("disabled");
    }
  } catch (err) {
    console.error("Submit error:", err);
    showNotification("Network error. Is the API running?", "error");
    btn.removeAttribute("disabled");
  } finally {
    btn.querySelector("span").textContent = "Send Message";
  }
});

function showNotification(msg, type) {
  // remove existing notifications
  document.querySelectorAll(".form-notification").forEach(n => n.remove());

  const notif = document.createElement("div");
  notif.className = "form-notification";
  notif.textContent = msg;
  notif.style.cssText = `
    position: fixed; bottom: 20px; right: 20px;
    padding: 12px 20px; border-radius: 8px; z-index: 9999;
    background: ${type === "success" ? "#4CAF50" : "#f44336"};
    color: white; font-size: 14px; font-weight: 500;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    transition: opacity 0.3s ease;
  `;
  document.body.appendChild(notif);
  setTimeout(() => {
    notif.style.opacity = "0";
    setTimeout(() => notif.remove(), 300);
  }, 4000);
}