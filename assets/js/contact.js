document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const status = document.getElementById('contact-status');
  const button = form.querySelector('button[type="submit"]');
  const FORM_ID = form.dataset.formId;
  if (!status || !button || !FORM_ID) return;

  const successMessage = "Thanks for getting in touch! We'll get back to you soon.";
  const emailError = 'Add an email address';
  const messageError = 'Write a message';
  const validationMessages = {
    'fi-sender-fullName': {
      tooLong: 'Add a name up to 100 characters'
    },
    'fi-sender-email': {
      valueMissing: emailError,
      tooLong: 'Add an email address up to 160 characters',
      typeMismatch: emailError
    },
    'fi-text-message': {
      valueMissing: messageError,
      tooLong: 'Add a message up to 2,000 characters'
    }
  };
  const fieldErrors = {
    'sender.fullName': 'Add a name using only letters, numbers, spaces, hyphens, apostrophes, periods and underscores',
    'sender.email': emailError,
    message: messageError
  };
  let forminit;
  let sending = false;

  function updateValidity(field) {
    const messages = validationMessages[field.name];
    if (!messages) return;

    field.setCustomValidity('');
    const constraint = Object.keys(messages).find((key) => field.validity[key]);
    if (constraint) field.setCustomValidity(messages[constraint]);
  }

  function validateFields() {
    let firstInvalid = null;

    Object.keys(validationMessages).forEach((name) => {
      const field = form.elements[name];
      updateValidity(field);
      if (!field.validity.valid && !firstInvalid) firstInvalid = field;
    });

    if (firstInvalid) firstInvalid.reportValidity();
    return !firstInvalid;
  }

  form.addEventListener('input', function (event) {
    if (validationMessages[event.target.name]) {
      event.target.setCustomValidity('');
    }
  });

  form.noValidate = true;

  function errorText(error) {
    const match = /['"]([^'"]+)['"]/.exec(error && error.message ? error.message : '');
    const field = error && error.fieldName ? error.fieldName : match && match[1];

    if (field && fieldErrors[field]) return fieldErrors[field];
    if (error && error.error === 'TOO_MANY_REQUESTS') return 'Please wait a few seconds and try again.';
    return 'Something went wrong. Please try again.';
  }

  function showStatus(message, type) {
    status.textContent = message;
    status.className = 'contact-status contact-status-' + type;
    status.hidden = false;
    if (type === 'error') status.focus();
  }

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (sending) return;
    if (!validateFields()) return;

    const formData = new FormData(form);
    const name = formData.get('fi-sender-fullName');
    if (typeof name === 'string') {
      formData.set('fi-sender-fullName', name.replace(/[\u2018\u2019]/g, "'"));
    }

    sending = true;
    button.disabled = true;
    button.textContent = 'Sending…';
    form.setAttribute('aria-busy', 'true');
    status.hidden = true;
    status.textContent = '';
    status.className = 'contact-status';

    try {
      if (!forminit) forminit = new Forminit();
      const { data, error } = await forminit.submit(FORM_ID, formData);

      if (error || !data || typeof data.hashId !== 'string') {
        showStatus(errorText(error), 'error');
        return;
      }

      form.reset();
      form.hidden = true;
      showStatus(successMessage, 'success');
    } catch (error) {
      showStatus('Something went wrong. Please try again.', 'error');
    } finally {
      sending = false;
      button.disabled = false;
      button.textContent = 'Send';
      form.removeAttribute('aria-busy');
    }
  });
});
