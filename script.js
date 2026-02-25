// Form validation

const form = document.getElementById("form");
const from = document.getElementById("from");
const destination = document.getElementById("destination");
const error = document.createElement("span");

function showError(input, message, index) {
  input.focus();
  input.style.border = "1px solid red";
  input.style.outline = "none";
  error.textContent = message;
  error.classList.add("error");
  form.children[index].after(error);
}

function showSuccess(input) {
  input.style.border = "1px solid gray";
  if (form.contains(error)) {
    error.remove();
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const fromData = from.value;
  const destinationData = destination.value;

  if (fromData == "") {
    showError(from, "Please enter source place", 1);
    return;
  } else {
    showSuccess(from);
  }

  if (destinationData == "") {
    showError(destination, "Please enter destination place", 3);
    return;
  } else {
    showSuccess(destination);
  }
});

// Active links of navigation bar

const allLinks = document.querySelectorAll(".nav-link");

allLinks.forEach((link) => {
  link.addEventListener("click", () => {
    allLinks.forEach((li) => {
      li.classList.remove("active");
      li.classList.remove("glow");
    });
    link.classList.add("active");
    link.classList.add("glow");
  });
});

// Menu bar

const menuBar = document.querySelector(".menuBar");
const endSelectors = document.querySelectorAll(".end");
const end = document.querySelector(".end");
const closeBtn = document.querySelector(".close-btn");

menuBar.addEventListener("click", () => {
  end.classList.add("menuBarOptions");
  menuBar.style.display = "none";
});

closeBtn.addEventListener("click", () => {
  end.classList.remove("menuBarOptions");
  menuBar.style.display = "flex";
});

endSelectors.forEach((link) => {
  link.addEventListener("click", () => {
    end.classList.remove("menuBarOptions");
    menuBar.style.display = "flex";
  });
});
