const loginForm = document.querySelector(".login-form");
const signupForm = document.querySelector(".signup-form");

const showSignup = document.getElementById("showSignup");
const showLogin = document.getElementById("showLogin");

// URL MODE
const params = new URLSearchParams(window.location.search);
const mode = params.get("mode");

if (mode === "signup") {
  signupForm.classList.toggle("active");
  loginForm.classList.toggle("active");
}

// CLICK EVENTS
showSignup.addEventListener("click", () => {
  signupForm.classList.toggle("active");
  loginForm.classList.toggle("active");
});

showLogin.addEventListener("click", () => {
  loginForm.classList.toggle("active");
  signupForm.classList.toggle("active");
});

const passwordInput = document.querySelector(".signup-password");
const regexText = document.querySelector(".regex");

passwordInput.addEventListener("input", () => {
  const password = passwordInput.value;

  const regex = /^[A-Z].*\d/;

  if (!regex.test(password)) {
    regexText.textContent =
      "Password must start with a capital letter and contain at least one number.";

    regexText.style.display = "block";
  } else {
    regexText.style.display = "none";
  }
});