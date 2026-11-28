// PART E: CONTACT FORM VALIDATION (contact.html)
// - On submit: preventDefault, check every required field.
// - Show a specific message in the feedback div and add is-invalid.
// - Move focus to the first invalid field.
// - Clear errors as the visitor corrects a field (input event).
// - When valid: show "Thanks, <first name>! ..." in #confirmBox using
//   textContent, remove d-none, and reset the form. No alert().

const form = document.querySelector("#contactForm");
const confirmBox = document.querySelector("#confirmBox");

// Show a field error using safe text.
function showError(input, message) {
  input.classList.add("is-invalid");
  input.setAttribute("aria-invalid", "true");
  document.querySelector(`#${input.id}Feedback`).textContent = message;
}

// Remove a field error after it is corrected.
function clearError(input) {
  input.classList.remove("is-invalid");
  input.removeAttribute("aria-invalid");
  document.querySelector(`#${input.id}Feedback`).textContent = "";
}

// Check the required value, email format and message length.
function checkField(input) {
  clearError(input);
  if (input.validity.valueMissing || (input.type !== "checkbox" && input.value.trim() === "")) {
    if (input.id === "firstName") {
      showError(input, "Please enter your first name.");
    } else if (input.id === "email") {
      showError(input, "Please enter your email address.");
    } else if (input.id === "message") {
      showError(input, "Please enter a message.");
    } else {
      showError(input, "Please tick the consent box.");
    }
    return false;
  }
  if (input.validity.typeMismatch) {
    showError(input, "Enter a valid email address.");
    return false;
  }
  if (input.minLength > 0 && input.value.trim().length < input.minLength) {
    showError(input, `Please write at least ${input.minLength} characters.`);
    return false;
  }
  return true;
}

// Validate all fields and confirm a valid form without sending it.
form.addEventListener("submit", event => {
  event.preventDefault();
  confirmBox.classList.add("d-none");
  confirmBox.textContent = "";
  let allGood = true;
  // Check each required field before deciding whether to continue.
  form.querySelectorAll("[required]").forEach(field => {
    if (!checkField(field)) allGood = false;
  });
  if (!allGood) {
    form.querySelector(".is-invalid").focus();
    return;
  }
  const firstName = document.querySelector("#firstName");
  confirmBox.textContent = `Thanks, ${firstName.value.trim()}! Your form is complete.`;
  confirmBox.classList.remove("d-none");
  form.reset();
});

// Recheck an invalid field while the visitor corrects it.
form.addEventListener("input", event => {
  if (event.target.classList.contains("is-invalid")) {
    checkField(event.target);
  }
});
