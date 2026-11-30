const form = document.querySelector('#registration-form');
const successCard = document.querySelector('#success-card');
const fields = {
  name: document.querySelector('#full-name'),
  email: document.querySelector('#email'),
  phone: document.querySelector('#phone'),
  course: document.querySelector('#course'),
  password: document.querySelector('#password'),
  confirm: document.querySelector('#confirm-password'),
  terms: document.querySelector('#terms'),
};

function showError(input, message, errorId) {
  const field = input.closest('.field');
  if (field) field.classList.toggle('invalid', Boolean(message));
  const error = document.querySelector('#' + errorId);
  if (error) error.textContent = message;
  input.setAttribute('aria-invalid', String(Boolean(message)));
}

function validate() {
  let valid = true;
  const checks = [
    [fields.name, fields.name.value.trim().length >= 2, 'Please enter your full name.', 'name-error'],
    [fields.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.value.trim()), 'Please enter a valid email address.', 'email-error'],
    [fields.phone, /^\+?[0-9\s()-]{10,16}$/.test(fields.phone.value.trim()) && fields.phone.value.replace(/\D/g, '').length >= 10 && fields.phone.value.replace(/\D/g, '').length <= 14, 'Enter a valid mobile number with at least 10 digits.', 'phone-error'],
    [fields.course, Boolean(fields.course.value), 'Please choose a course.', 'course-error'],
    [fields.password, fields.password.value.length >= 8, 'Use at least 8 characters for your password.', 'password-error'],
    [fields.confirm, fields.confirm.value.length > 0 && fields.confirm.value === fields.password.value, 'Your passwords do not match.', 'confirm-error'],
  ];
  checks.forEach(([input, passes, message, id]) => {
    showError(input, passes ? '' : message, id);
    if (!passes) valid = false;
  });

  const genderSelected = Boolean(form.querySelector('input[name="gender"]:checked'));
  document.querySelector('#gender-error').textContent = genderSelected ? '' : 'Please select an option.';
  document.querySelector('.gender-field').classList.toggle('invalid', !genderSelected);
  if (!genderSelected) valid = false;

  const termsError = document.querySelector('#terms-error');
  termsError.textContent = fields.terms.checked ? '' : 'Please agree before continuing.';
  fields.terms.setAttribute('aria-invalid', String(!fields.terms.checked));
  if (!fields.terms.checked) valid = false;
  return valid;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!validate()) {
    form.querySelector('[aria-invalid="true"]')?.focus();
    return;
  }

  const firstName = fields.name.value.trim().split(/\s+/)[0];
  document.querySelector('#success-copy').textContent = 'Thanks, ' + firstName + '! Your registration has been received. We’ll be in touch at ' + fields.email.value.trim() + '.';
  form.hidden = true;
  successCard.hidden = false;
  successCard.focus();
});

form.querySelectorAll('.toggle-password').forEach((button) => {
  button.addEventListener('click', () => {
    const input = button.parentElement.querySelector('input');
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    button.textContent = show ? 'Hide' : 'Show';
    button.setAttribute('aria-label', (show ? 'Hide' : 'Show') + ' password');
    button.setAttribute('aria-pressed', String(show));
  });
});

document.querySelector('#register-another').addEventListener('click', () => {
  form.reset();
  form.querySelectorAll('.invalid').forEach((field) => field.classList.remove('invalid'));
  form.querySelectorAll('[aria-invalid]').forEach((input) => input.removeAttribute('aria-invalid'));
  form.querySelectorAll('.error-message').forEach((error) => { error.textContent = ''; });
  form.querySelectorAll('.toggle-password').forEach((button) => {
    button.textContent = 'Show';
    button.setAttribute('aria-label', 'Show password');
    button.setAttribute('aria-pressed', 'false');
  });
  successCard.hidden = true;
  form.hidden = false;
  fields.name.focus();
});
