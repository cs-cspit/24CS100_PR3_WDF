const form = document.getElementById("registrationForm");
const strengthMeter = document.getElementById("strengthMeter");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let valid = true;

  // Name validation
  const name = document.getElementById("name").value.trim();
  if (name === "") {
    showError("nameError", "Name is required");
    valid = false;
  } else {
    clearError("nameError");
  }

  // Email validation
  const email = document.getElementById("email").value;
  if (!email.includes("@") || !email.includes(".")) {
    showError("emailError", "Enter a valid email");
    valid = false;
  } else {
    clearError("emailError");
  }

  // Phone validation
  const phone = document.getElementById("phone").value;
  if (!/^\d{10}$/.test(phone)) {
    showError("phoneError", "Enter a 10-digit number");
    valid = false;
  } else {
    clearError("phoneError");
  }
  //DOB
  const dob = document.getElementById("dob").value;
  if (dob === "") {
    showError("dobError", "Date of birth is required");
    valid = false;
  } else {
    clearError("dobError");
  }

  // Password
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  if (password.length < 6) {
    showError("passwordError", "Password must be at least 6 characters");
    valid = false;
  } else {
    clearError("passwordError");
  }

  if (password !== confirmPassword) {
    showError("confirmPasswordError", "Passwords do not match");
    valid = false;
  } else {
    clearError("confirmPasswordError");
  }

  if (valid) {
    alert("Registration successful!");
    form.reset();
    strengthMeter.value = 0;
  }
});

// Helper functions
function showError(id, message) {
  document.getElementById(id).innerText = message;
}

function clearError(id) {
  document.getElementById(id).innerText = "";
}

// Password strength meter
document.getElementById("password").addEventListener("input", function () {
  const val = this.value;
  let strength = 0;
  if (val.length > 5) strength++;
  if (/[A-Z]/.test(val)) strength++;
  if (/[0-9]/.test(val)) strength++;
  if (/[^A-Za-z0-9]/.test(val)) strength++;
  strengthMeter.value = strength;
});
