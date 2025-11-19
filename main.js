const userName = document.querySelector("#username");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirm_password");
const form = document.querySelector("form");

const showError = (input, message) => {
  let parent = input.parentElement;
  let span = parent.querySelector("span");
  parent.classList.add("error");
  span.innerHTML = message;
};

// const showSuccess = (input) => {
//   let parent = input.parentElement;
//   let span = parent.querySelector("span");
//   parent.classList.remove("error");
//   span.innerText = "";
// };

const checkEmpty = (input) => {
  let parent = input.parentElement;
  const successIcon = parent.querySelector(".success-icon");
  const errorIcon = parent.querySelector(".error-icon");

  input.value = input.value.trim();
  if (input.value === "") {
    showError(input, ` không được để trống!`);
    errorIcon.style.display = "block";
    successIcon.style.display = "none";
    return false;
  } else {
    successIcon.style.display = "block";
    errorIcon.style.display = "none";
    return true;
  }
};

const clearError = (input) => {
  let parent = input.parentElement;
  parent.classList.remove("error");
  parent.querySelector("span").innerText = "";
};

const checkEmail = (input) => {
  let parent = input.parentElement;
  const successIcon = parent.querySelector(".success-icon");
  const errorIcon = parent.querySelector(".error-icon");
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  console.log(input);
  if (regexEmail.test(input.value)) {
    clearError(input);
    successIcon.style.display = "block";
    errorIcon.style.display = "none";
    return true;
  } else {
    showError(input, "Email không hợp lệ!");
    errorIcon.style.display = "block";
    successIcon.style.display = "none";
    return false;
  }
};

const checkLengthPassword = (input, length) => {
  let parent = input.parentElement;
  const successIcon = parent.querySelector(".success-icon");
  const errorIcon = parent.querySelector(".error-icon");
  input.value = input.value.trim();
  if (input.value.length < 8) {
    showError(input, `Mật Khẩu ít nhất ${length} ký tự.`);
    errorIcon.style.display = "block";
    successIcon.style.display = "none";
    return false;
  } else {
    clearError(input);
    errorIcon.style.display = "none";
    successIcon.style.display = "block";
    return true;
  }
};

[userName, email, password, confirmPassword].forEach((input) => {
  input.addEventListener("input", () => {
    const notEmpty = checkEmpty(input);

    if (notEmpty && input.id !== "email") {
      clearError(input);
    }

    if (input.id === "email" && notEmpty) {
      checkEmail(input);
    }

    if (input.id === "password" && notEmpty) {
      checkLengthPassword(input, 8);
    }

    if (input.id === "confirm_password" && notEmpty) {
      checkLengthPassword(input, 8);
    }
  });
});
