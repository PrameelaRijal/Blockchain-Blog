document.addEventListener('DOMContentLoaded', () => {

  // Register form validation behavior per your requirement:
  // If user focuses a lower field but previous field is empty,
  // highlight previous field in red and focus it.
  const form = document.getElementById('registerForm');

  if (form) {
    const username = document.getElementById('username');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const confirm = document.getElementById('confirm');

    const err = {
      username: document.getElementById('err-username'),
      email: document.getElementById('err-email'),
      password: document.getElementById('err-password'),
      confirm: document.getElementById('err-confirm'),
    };

    const rows = {
      username: username?.closest('.form-row'),
      email: email?.closest('.form-row'),
      password: password?.closest('.form-row'),
      confirm: confirm?.closest('.form-row')
    };

    // helper to show invalid
    function markInvalid(fieldName, message) {
      const r = rows[fieldName];
      if (r) r.classList.add('invalid');
      if (err[fieldName]) err[fieldName].textContent = message || '';
    }

    // helper to clear invalid
    function clearInvalid(fieldName) {
      const r = rows[fieldName];
      if (r) r.classList.remove('invalid');
      if (err[fieldName]) err[fieldName].textContent = '';
    }

    // on focus of a field, check previous field
    email?.addEventListener('focus', () => {
      if (!username.value.trim()) {
        markInvalid('username', 'Please fill the username first.');
        username.focus();
      } else {
        clearInvalid('username');
      }
    });

    password?.addEventListener('focus', () => {
      if (!email.value.trim()) {
        markInvalid('email', 'Please fill the email first.');
        email.focus();
      } else {
        clearInvalid('email');
      }
    });

    confirm?.addEventListener('focus', () => {
      if (!password.value.trim()) {
        markInvalid('password', 'Please set a password first.');
        password.focus();
      } else {
        clearInvalid('password');
      }
    });

    // basic live validation
    username?.addEventListener('input', () => {
      if (username.value.trim().length >= 3)
        clearInvalid('username');
      else
        markInvalid('username', 'Minimum 3 characters.');
    });

    email?.addEventListener('input', () => {
      const ok = /\S+@\S+\.\S+/.test(email.value);
      if (ok)
        clearInvalid('email');
      else
        markInvalid('email', 'Enter a valid email.');
    });

    password?.addEventListener('input', () => {
      if (password.value.length >= 6)
        clearInvalid('password');
      else
        markInvalid('password', 'At least 6 characters.');
    });

    confirm?.addEventListener('input', () => {
      if (confirm.value === password.value)
        clearInvalid('confirm');
      else
        markInvalid('confirm', 'Passwords do not match.');
    });

    // final submit
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();

      let valid = true;

      if (username.value.trim().length < 3) {
        markInvalid('username', 'Minimum 3 characters.');
        valid = false;
      }
      if (!/\S+@\S+\.\S+/.test(email.value)) {
        markInvalid('email', 'Enter a valid email.');
        valid = false;
      }
      if (password.value.length < 6) {
        markInvalid('password', 'At least 6 characters.');
        valid = false;
      }
      if (confirm.value !== password.value) {
        markInvalid('confirm', 'Passwords do not match.');
        valid = false;
      }

      if (valid) {
        // simulate registration success (replace with real backend call)
        alert('Registration successful! ');
        form.reset();
        Object.keys(rows).forEach(k => clearInvalid(k));
      } else {
        // focus first invalid input
        const firstInvalid = form.querySelector('.form-row.invalid input');
        if (firstInvalid) firstInvalid.focus();
      }
    });
  }
});
