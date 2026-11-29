const contactForm = /** @type {HTMLFormElement | null} */ (
  document.querySelector('[data-contact-form]')
);

if (contactForm) {
  const status = /** @type {HTMLElement | null} */ (
    contactForm.querySelector('[data-form-status]')
  );
  const fallback = /** @type {HTMLElement | null} */ (
    contactForm.querySelector('[data-form-fallback]')
  );
  const preview = /** @type {HTMLTextAreaElement | null} */ (
    contactForm.querySelector('[data-request-preview]')
  );
  const copyButton = /** @type {HTMLButtonElement | null} */ (
    contactForm.querySelector('[data-copy-request]')
  );

  const fields = {
    name: /** @type {HTMLInputElement | null} */ (contactForm.querySelector('#name')),
    email: /** @type {HTMLInputElement | null} */ (contactForm.querySelector('#email')),
    profile: /** @type {HTMLSelectElement | null} */ (contactForm.querySelector('#profile')),
    message: /** @type {HTMLTextAreaElement | null} */ (contactForm.querySelector('#message')),
    consent: /** @type {HTMLInputElement | null} */ (contactForm.querySelector('#consent')),
  };

  const setFieldError = (field, message) => {
    if (field) field.setCustomValidity(message);
  };

  const clearErrors = () => {
    Object.values(fields).forEach((field) => {
      if (field) field.setCustomValidity('');
    });
  };

  const validate = () => {
    clearErrors();
    if (fields.name && !fields.name.value.trim()) {
      setFieldError(fields.name, 'Inserisci nome e cognome.');
    }
    if (fields.email && !fields.email.value.trim()) {
      setFieldError(fields.email, 'Inserisci un indirizzo email.');
    } else if (fields.email && !fields.email.checkValidity()) {
      setFieldError(fields.email, 'Inserisci un indirizzo email valido.');
    }
    if (fields.profile && !fields.profile.value) {
      setFieldError(fields.profile, 'Seleziona il tuo profilo.');
    }
    if (fields.message && !fields.message.value.trim()) {
      setFieldError(fields.message, 'Raccontaci il tuo progetto.');
    }
    if (fields.consent && !fields.consent.checked) {
      setFieldError(fields.consent, 'È necessario il consenso per procedere.');
    }
    return contactForm.checkValidity();
  };

  Object.values(fields).forEach((field) => {
    if (field) {
      field.addEventListener('input', () => field.setCustomValidity(''));
      field.addEventListener('change', () => field.setCustomValidity(''));
    }
  });

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validate()) {
      contactForm.reportValidity();
      if (status) {
        status.textContent = 'Controlla i campi evidenziati e riprova.';
      }
      return;
    }

    const data = new FormData(contactForm);
    const name = String(data.get('name') ?? '');
    const email = String(data.get('email') ?? '');
    const profile = String(data.get('profile') ?? '');
    const message = String(data.get('message') ?? '');
    const subject = `Richiesta informazioni Persiana Medisol — ${name}`;
    const body = [
      'Buongiorno Medisol,',
      '',
      message,
      '',
      `Nome: ${name}`,
      `Email: ${email}`,
      `Profilo: ${profile}`,
      '',
      'Acconsento a essere ricontattato/a in merito a questa richiesta.',
    ].join('\n');

    if (status) {
      status.textContent =
        'La bozza è pronta. Se il programma email non si apre, usa il riquadro qui sotto.';
    }

    if (fallback) {
      fallback.hidden = false;
    }
    if (preview) {
      preview.value = `Oggetto: ${subject}\n\n${body}`;
    }

    const mailtoUrl = `mailto:info@medisol.it?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  });

  if (copyButton && preview) {
    copyButton.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(preview.value);
        if (status) {
          status.textContent = 'Messaggio copiato. Incollalo in una nuova email a info@medisol.it.';
        }
      } catch {
        preview.select();
        if (status) {
          status.textContent = 'Seleziona e copia il testo manualmente, poi invialo a info@medisol.it.';
        }
      }
    });
  }
}