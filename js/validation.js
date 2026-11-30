const orderForm = document.querySelector('.order-form');

if (orderForm) {
  const nameInput = orderForm.querySelector('#order-name');
  const emailInput = orderForm.querySelector('#order-email');
  const phoneInput = orderForm.querySelector('#order-phone');
  const productInput = orderForm.querySelector('#order-product');
  const agreementInput = orderForm.querySelector('#order-agreement');

  const nameError = orderForm.querySelector('#order-name-error');
  const emailError = orderForm.querySelector('#order-email-error');
  const phoneError = orderForm.querySelector('#order-phone-error');
  const productError = orderForm.querySelector('#order-product-error');
  const agreementError = orderForm.querySelector('#order-agreement-error');

  const formMessage = orderForm.querySelector('.form-message');

  function showError(input, errorElement, message) {
    errorElement.textContent = message;
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', errorElement.id);
  }

  function clearError(input, errorElement) {
    errorElement.textContent = '';
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
  }

  function validateName() {
    if (nameInput.value.trim().length < 2) {
      showError(nameInput, nameError, 'Введите имя не короче 2 символов.');
      return false;
    }

    clearError(nameInput, nameError);
    return true;
  }

  function validateEmail() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailInput.value.trim())) {
      showError(emailInput, emailError, 'Введите корректный e-mail.');
      return false;
    }

    clearError(emailInput, emailError);
    return true;
  }

  function validatePhone() {
    const digits = phoneInput.value.replace(/\D/g, '');

    if (digits.length !== 11 || !['7', '8'].includes(digits[0])) {
      showError(phoneInput, phoneError, 'Введите корректный номер телефона.');
      return false;
    }

    clearError(phoneInput, phoneError);
    return true;
  }

  function validateProduct() {
    if (!productInput.value) {
      showError(productInput, productError, 'Выберите товар.');
      return false;
    }

    clearError(productInput, productError);
    return true;
  }

  function validateAgreement() {
    if (!agreementInput.checked) {
      showError(agreementInput, agreementError, 'Необходимо дать согласие.');
      return false;
    }

    clearError(agreementInput, agreementError);
    return true;
  }

  orderForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const results = [
      validateName(),
      validateEmail(),
      validatePhone(),
      validateProduct(),
      validateAgreement()
    ];

    formMessage.classList.remove('form-message--success', 'form-message--error');

    if (!results.every(Boolean)) {
      formMessage.textContent = 'Проверьте поля формы.';
      formMessage.classList.add('form-message--error');
      return;
    }

    formMessage.textContent = 'Заявка успешно прошла проверку. Отправка имитирована.';
    formMessage.classList.add('form-message--success');

    orderForm.reset();
  });

  nameInput.addEventListener('input', validateName);
  emailInput.addEventListener('input', validateEmail);
  phoneInput.addEventListener('input', validatePhone);
  productInput.addEventListener('change', validateProduct);
  agreementInput.addEventListener('change', validateAgreement);

  const id = new URLSearchParams(window.location.search).get('id');

  if (id && Array.from(productInput.options).some(option => option.value === id && !option.disabled)) {
    productInput.value = id;
  }
}