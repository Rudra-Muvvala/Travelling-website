const form = document.querySelector("form");
const email = document.getElementById("email");
const password = document.getElementById("create-password");
const confirmPassword = document.getElementById("confirm-password");
const inputBox = document.querySelector(".input-box");
const error = document.createElement("span");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(form);

  const passwordInput = formData.get("create-password");
  const confirmPasswordInput = formData.get("confirm-password");
  const emailInput = formData.get("email-id");

  function showError(input, message, index) {
    input.style.border = "1px solid red";
    input.style.outline = "none";
    error.textContent = message;
    inputBox.children[index].after(error);
    error.classList.add("error");
    input.focus();
  }

  function inputSuccess(formInput, input) {
    if (formInput.includes("@") || formInput != "") {
      input.style.border = "1px solid rgb(194, 192, 192)";
      if (inputBox.contains(error)) {
        inputBox.removeChild(error);
      }
    }
  }

  function success() {
    email.style.border = "1px solid rgb(194, 192, 192)";
    password.style.border = "1px solid rgb(194, 192, 192)";
    confirmPassword.style.border = "1px solid rgb(194, 192, 192)";
  }

  if (emailInput === "") {
    showError(email, "Please enter email !", 0);
    return;
  } else if (!emailInput.includes("@") || !emailInput.includes(".")) {
    showError("Please enter valid email !", 0);
    return;
  } else {
    inputSuccess(emailInput, email);
  }

  if (passwordInput !== confirmPasswordInput || passwordInput == "") {
    // Password field
    if (passwordInput == "") {
      showError(password, "Please enter password !", 1);
      return;
    } else {
      inputSuccess(passwordInput, password);
    }

    // Confirm-password field
    if (confirmPasswordInput == "") {
      showError(
        confirmPassword,
        "Please enter the password again to confirm !",
        2,
      );
      return;
    } else {
      inputSuccess(confirmPasswordInput, confirmPassword);
    }

    // Passwords didn't match
    if (passwordInput === confirmPasswordInput) {
      inputSuccess(confirmPasswordInput, confirmPassword);
    } else {
      showError(confirmPassword, `Passwords didn't match !`, 2);
      return;
    }
  }

  success();

  setTimeout(() => {
    window.location.href = "index.html";
    form.reset();
  }, 1000);
});
