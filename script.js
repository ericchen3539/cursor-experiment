// Simple counter - a good target for Cursor experiments!
let count = 0;

// Global error handler - log to console for monitoring
window.addEventListener('error', (event) => {
  console.error('[App Error]', event.message, event.filename, event.lineno, event.colno, event.error);
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('[Unhandled Promise Rejection]', event.reason);
});

const display = document.querySelector('.counter-display');
const button = document.getElementById('incrementBtn');

function updateDisplay() {
  if (display) display.textContent = count;
}

if (button) {
  button.addEventListener('click', () => {
    count += 1;
    updateDisplay();
  });
}

if (display) updateDisplay();

// Form validation
const form = document.getElementById('feedbackForm');
if (form) {
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');
  const submitSuccess = document.getElementById('submitSuccess');
  const resetBtn = document.getElementById('resetBtn');

  function showError(el, message) {
    if (!el) return;
    el.textContent = message;
  }

  function clearError(el) {
    if (!el) return;
    el.textContent = '';
  }

  function setInputError(input, hasError) {
    if (!input) return;
    input.classList.toggle('error', hasError);
  }

  function validateName(value) {
    if (!value.trim()) return 'Name is required';
    if (value.trim().length < 2) return 'Name must be at least 2 characters';
    return '';
  }

  function validateEmail(value) {
    if (!value.trim()) return 'Email is required';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) return 'Please enter a valid email address';
    return '';
  }

  function validateMessage(value) {
    if (!value.trim()) return 'Message is required';
    if (value.trim().length < 10) return 'Message must be at least 10 characters';
    return '';
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (submitSuccess) submitSuccess.hidden = true;

    const nameVal = nameInput?.value ?? '';
    const emailVal = emailInput?.value ?? '';
    const messageVal = messageInput?.value ?? '';

    const nameErr = validateName(nameVal);
    const emailErr = validateEmail(emailVal);
    const messageErr = validateMessage(messageVal);

    showError(nameError, nameErr);
    showError(emailError, emailErr);
    showError(messageError, messageErr);

    setInputError(nameInput, !!nameErr);
    setInputError(emailInput, !!emailErr);
    setInputError(messageInput, !!messageErr);

    if (nameErr || emailErr || messageErr) {
      return;
    }

    if (submitSuccess) {
      submitSuccess.textContent = 'Thank you! Your feedback has been submitted.';
      submitSuccess.hidden = false;
    }
    form.reset();
    clearError(nameError);
    clearError(emailError);
    clearError(messageError);
    setInputError(nameInput, false);
    setInputError(emailInput, false);
    setInputError(messageInput, false);
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      clearError(nameError);
      clearError(emailError);
      clearError(messageError);
      setInputError(nameInput, false);
      setInputError(emailInput, false);
      setInputError(messageInput, false);
      if (submitSuccess) submitSuccess.hidden = true;
    });
  }
}
