const form = document.querySelector("form");
const email = document.getElementById("email");
const password = document.getElementById("password");
const error = document.createElement("span");
const inputSection = document.querySelector(".input");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(form);
  const emailInput = formData.get("email");
  const passwordInput = formData.get("password");
  console.log(formData);

  // Showing input errors
  function showError(input, message, index) {
    input.style.border = "1px solid red";
    input.style.outline = "none";
    error.classList.add("error");
    error.textContent = message;
    inputSection.children[index].after(error);
    input.focus();
  }

  // Showing input success
  function showSuccess(input) {
    input.style.border = "1px solid rgb(194, 192, 192)";
    if (inputSection.contains(error)) {
      inputSection.removeChild(error);
    }
  }

  // Email validation
  if (emailInput === "") {
    showError(email, "Please enter email !", 0);
    return;
  } else {
    showSuccess(email);
  }

  // Password validation
  if (passwordInput === "") {
    showError(password, "Please enter password !", 1);
    return;
  } else {
    showSuccess(password);
  }

  setTimeout(() => {
    window.location.href = "home.html";
    form.reset();
  }, 1000);
  // Resetting the form
});
