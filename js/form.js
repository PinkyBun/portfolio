// Contact Form Handlers

export function initForm() {
  const submitBtn = document.getElementById('formSubmitBtn');
  const successMessage = document.getElementById('formSuccessMessage');
  const nameInput = document.getElementById('formName');
  const emailInput = document.getElementById('formEmail');
  const messageInput = document.getElementById('formMessage');

  if (!submitBtn || !successMessage) return;

  submitBtn.addEventListener('click', () => {
    // Basic validation
    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const message = messageInput ? messageInput.value.trim() : '';

    if (!name || !email || !message) {
      alert('Please fill in all fields before submitting.');
      return;
    }

    // Success State
    successMessage.textContent = 'Success! Message sent successfully.';
    successMessage.style.display = 'block';

    // Reset Form Fields
    if (nameInput) nameInput.value = '';
    if (emailInput) emailInput.value = '';
    if (messageInput) messageInput.value = '';

    // Hide message after 5 seconds
    setTimeout(() => {
      successMessage.style.display = 'none';
    }, 5000);
  });
}
