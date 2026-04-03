// ─── Contact Form — EmailJS Integration ──────────────────────────────────────

(function () {
  emailjs.init({ publicKey: EMAILJS_CONFIG.PUBLIC_KEY });

  const FIELD_IDS = ['fname', 'lname', 'email', 'phone', 'message'];

  function getFormValues() {
    return {
      fname:   document.getElementById('fname').value.trim(),
      lname:   document.getElementById('lname').value.trim(),
      email:   document.getElementById('email').value.trim(),
      phone:   document.getElementById('phone').value.trim(),
      service: document.getElementById('service').value,
      message: document.getElementById('message').value.trim(),
    };
  }

  function validate({ fname, phone, service, message }) {
    if (!fname || !phone || !service || !message) {
      return 'Please fill in all required fields.';
    }
    return null;
  }

  function buildTemplateParams({ fname, lname, email, phone, service, message }) {
    return {
      from_name:  `${fname} ${lname}`.trim(),
      from_email: email || 'Not provided',
      from_phone: phone,
      service,
      message,
      to_email:   EMAILJS_CONFIG.TO_EMAIL,
    };
  }

  function setStatus(message, isError) {
    const el = document.getElementById('form-status');
    el.textContent = message;
    el.style.color = isError ? '#dc2626' : '#16a34a';
    el.style.display = 'block';
  }

  function setLoading(isLoading) {
    const btn = document.getElementById('submitBtn');
    btn.disabled = isLoading;
    btn.textContent = isLoading ? 'Sending…' : 'Send Message';
  }

  function clearForm() {
    FIELD_IDS.forEach(id => (document.getElementById(id).value = ''));
    document.getElementById('service').value = '';
  }

  async function handleSubmit() {
    const values = getFormValues();
    const error = validate(values);

    if (error) {
      setStatus(error, true);
      return;
    }

    setLoading(true);
    document.getElementById('form-status').style.display = 'none';

    try {
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        buildTemplateParams(values)
      );
      setStatus("✅ Message sent! We'll be in touch soon.", false);
      clearForm();
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('❌ Failed to send. Please call us on 078 590 7122.', true);
    } finally {
      setLoading(false);
    }
  }

  document.getElementById('submitBtn').addEventListener('click', handleSubmit);
})();
