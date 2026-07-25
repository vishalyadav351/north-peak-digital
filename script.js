document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const successMsg = document.getElementById('formSuccess');

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const showError = (input, errorEl) => {
    input.parentElement.classList.add('error');
    errorEl.style.display = 'block';
  };

  const clearError = (input, errorEl) => {
    input.parentElement.classList.remove('error');
    errorEl.style.display = 'none';
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    if (!nameInput.value.trim()) {
      showError(nameInput, document.getElementById('nameError'));
      isValid = false;
    } else {
      clearError(nameInput, document.getElementById('nameError'));
    }

    if (!validateEmail(emailInput.value.trim())) {
      showError(emailInput, document.getElementById('emailError'));
      isValid = false;
    } else {
      clearError(emailInput, document.getElementById('emailError'));
    }

    if (!messageInput.value.trim()) {
      showError(messageInput, document.getElementById('messageError'));
      isValid = false;
    } else {
      clearError(messageInput, document.getElementById('messageError'));
    }

    if (isValid) {
      successMsg.style.display = 'block';
      form.reset();
      setTimeout(() => {
        successMsg.style.display = 'none';
      }, 5000);
    }
  });
});