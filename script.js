document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('signup-form');
  const emailInput = document.getElementById('email');
  const messageDiv = document.getElementById('form-message');
  const currentYearSpan = document.getElementById('current-year');

  // Set current year in footer
  currentYearSpan.textContent = new Date().getFullYear();

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();

    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      showMessage('Please enter your email.', 'error');
    } else if (!emailRegex.test(email)) {
      showMessage('Please enter a valid email address.', 'error');
    } else {
      // Simulate success
      form.reset();
      showMessage('Thank you! We’ll notify you when we launch.', 'success');
      // Hide message after 5 seconds
      setTimeout(() => {
        messageDiv.classList.remove('show');
      }, 5000);
    }
  });

  function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = 'form-message';
    messageDiv.classList.add('show', type);
  }

  // Accessibility: Add focus indication for keyboard users
  document.querySelectorAll('a, button, input').forEach((el) => {
    el.addEventListener('mousedown', () => {
      el.classList.remove('keyboard-focus');
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        el.classList.add('keyboard-focus');
      }
    });
    el.addEventListener('blur', () => {
      el.classList.remove('keyboard-focus');
    });
  });
});