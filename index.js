const form = document.querySelector(".wrapper__email");
const error = document.querySelector(".js-error");
const icon = document.querySelector(".email__error");
const input = document.getElementById('email');

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (validateEmail()) {
    // Show success message
    error.textContent = 'Thank you! You’re subscribed.';
    icon.classList.remove('visible');
    input.classList.remove('border-red');
    input.value = '';
  }
});

input.addEventListener('focus', () => {
  clearError();
})

function validateEmail() {
  let isValid = true;
  const email = input.value.trim();
  // Clear input field
  clearError();

  if (email === '') {
    setErrorMsg('Please provide an email!');
    isValid = false;
  } else if (!isEmail(email)) {
    setErrorMsg('Please provide a valid email!');
    isValid = false;
  }
  return isValid;
}

// Display error message
function setErrorMsg(message) {
  error.textContent = message;
  icon.classList.add('visible');
  input.classList.add('border-red');
}

// Clear error
function clearError() {
  icon.classList.remove('visible');
  input.classList.remove('border-red');
  error.textContent = '';
}

// Email validation with regex
function isEmail(email) {
  const re = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  return re.test(email);
}