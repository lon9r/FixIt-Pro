const form = document.getElementById('repairForm');

form.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;

  form.querySelectorAll('.form-group').forEach(group => {
    const input = group.querySelector('input, textarea');
    const error = group.querySelector('.error');

    // Очистка ошибки
    error.style.display = 'none';

    // Проверка пустых полей
    if (!input.value.trim()) {
      error.textContent = 'This field is required';
      error.style.display = 'block';
      valid = false;
      return;
    }

    // Валидация телефона
    if (input.name === 'phone') {
      const phone = input.value;

      // Убираем всё кроме цифр
      const digitsOnly = phone.replace(/\D/g, '');

      // 10–15 цифр — нормальный международный номер
      if (digitsOnly.length < 10 || digitsOnly.length > 15) {
        error.textContent = 'Enter a valid phone number';
        error.style.display = 'block';
        valid = false;
      }
    }
  });

  if (valid) {
    alert('Form submitted!');
    form.reset();
  }
});

const phoneInput = document.querySelector('input[name="phone"]');

phoneInput.addEventListener('input', () => {
  phoneInput.value = phoneInput.value.replace(/[^0-9+\-\s()]/g, '');
});