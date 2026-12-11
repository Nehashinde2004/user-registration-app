const sections = document.querySelectorAll('main section');
const main = document.querySelector('main');
const registerForm = document.getElementById('registerForm');
const loginForm = document.getElementById('loginForm');
const profile = document.getElementById('profile');
let timer;

function show(id) {
  sections.forEach(section => section.hidden = section.id !== id);
}

document.querySelectorAll('[data-show]').forEach(button => {
  button.addEventListener('click', () => show(button.dataset.show));
});

function send(url, form) {
  return fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(Object.fromEntries(new FormData(form)))
  });
}

const rules = [
  ['firstName', /^[A-Za-z' -]+$/, 'First name must not contain numbers or symbols'],
  ['lastName', /^[A-Za-z' -]+$/, 'Last name must not contain numbers or symbols'],
  ['phone', /^\d{10}$/, 'Phone number must be 10 digits'],
  ['password', /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]+$/, 'Password needs letters and numbers, with no special characters'],
  ['postalCode', /^\d{6}$/, 'Postal code must be 6 digits']
];

registerForm.addEventListener('submit', async event => {
  event.preventDefault();

  for (const [name, pattern, message] of rules) {
    const input = registerForm.elements[name];
    input.setCustomValidity(pattern.test(input.value) ? '' : message);
  }
  if (!registerForm.reportValidity()) return;

 const response = await send('/register', registerForm);
const message = await response.text();
alert(message);

if (message === 'Registered successfully') {
  registerForm.reset();
  show('login');
}
});

registerForm.addEventListener('input', event => event.target.setCustomValidity(''));

const loginInputs = [...loginForm.querySelectorAll('input')];
const loginError = document.getElementById('loginError');

loginForm.addEventListener('submit', async event => {
  event.preventDefault();
  loginError.textContent = '';

  loginInputs.forEach(input => input.classList.toggle('invalid', !input.value));
  if (loginInputs.some(input => !input.value)) {
    loginError.textContent = 'Enter your username and password';
    return;
  }

  const response = await send('/login', loginForm);
  if (!response.ok) {
    loginInputs.forEach(input => input.classList.add('invalid'));
    loginError.textContent = await response.text();
    return;
  }

  const u = await response.json();
  const showDetails = () => {
  document.getElementById('details').textContent =
    `User: ${u.username}\n` +
    `DOB: ${u.dob}\n` +
    `Phone: ${u.phone}\n` +
    `Address: ${u.address1}, ${u.address2}, ${u.postalCode}\n` +
    `Time: ${new Date().toLocaleString()}`;
};
  showDetails();
  timer = setInterval(showDetails, 1000);

  loginForm.reset();
  main.hidden = true;
  profile.hidden = false;
});

loginForm.addEventListener('input', event => {
  event.target.classList.remove('invalid');
  loginError.textContent = '';
});
document.getElementById('logout').addEventListener('click', () => {
  clearInterval(timer);
  profile.hidden = true;
  main.hidden = false;
  show('home');
});