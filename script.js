const passwordElm = document.getElementById("password");
const eyeIcon = document.getElementById("eye-icon");

eyeIcon.addEventListener("click", function () {
  if ((passwordElm.type == "password")) {
    passwordElm.type = "text";
    eyeIcon.src = "images/eye-open.png";
  } else {
    passwordElm.type = "password";
    eyeIcon.src = "images/eye-close.png";
  }
});
