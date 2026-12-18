// Dark and Light Mode Feature

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "Switch to Light Mode";
    } else {
        themeToggle.textContent = "Switch to Dark Mode";
    }
});

// Contact Form Validation

const contactForm = document.getElementById("contactForm");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");

const messageInput = document.getElementById("message");
const messageError = document.getElementById("messageError");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    emailError.textContent = "";
    messageError.textContent = "";

    emailInput.classList.remove("input-error");
    messageInput.classList.remove("input-error");

    const emailValue = emailInput.value.trim();
    const messageValue = messageInput.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let isValid = true;

    if (emailValue === "") {
        emailError.textContent = "Email address is required.";
        emailInput.classList.add("input-error");
        isValid = false;
    } else if (!emailPattern.test(emailValue)) {
        emailError.textContent = "Please enter a valid email address.";
        emailInput.classList.add("input-error");
        isValid = false;
    }

    if (messageValue === "") {
        messageError.textContent = "Message is required.";
        messageInput.classList.add("input-error");
        isValid = false;
    }

    if (isValid) {
        alert("Form validation successful!");
    }
});
// Back to Top Button

const backToTop = document.getElementById("backToTop");

// Show button when scrolling down
window.addEventListener("scroll", function () {
    if (window.scrollY > 200) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

// Scroll to the top when clicked
backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});