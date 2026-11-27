/* Shared WhatsApp (and optional email fallback) RSVP behavior; no responses are stored by the site. */
window.initWeddingRSVP = (form, config, names) => {
  const waRaw = String(config.whatsapp || '').trim();
  const waDigits = waRaw.replace(/\D/g, '');
  const hasWhatsApp = waDigits.length >= 7;
  const email = String(config.email || '').trim();
  const validEmail = /^[^\s@<>?,;:%]+@[^\s@<>?,;:%]+\.[^\s@<>?,;:%]+$/.test(email);

  form.innerHTML = `<label for="rsvp-name">Your full name</label>
    <input id="rsvp-name" name="guestName" autocomplete="name" maxlength="120" placeholder="First and last name" required>
    <label for="rsvp-attendance">Will you be attending?</label>
    <select id="rsvp-attendance" name="attendance" required>
      <option value="">Please select Yes or No</option>
      <option value="yes">Yes — Joyfully accepts</option>
      <option value="no">No — Regretfully declines</option>
    </select>
    <div id="rsvp-party" hidden><label for="rsvp-count">Number of guests</label>
      <input id="rsvp-count" name="guestCount" type="number" min="1" max="20" step="1" value="1" disabled aria-describedby="rsvp-count-help">
      <small id="rsvp-count-help">Including yourself</small></div>
    <button type="submit" class="action rsvp-link">${hasWhatsApp ? 'Send RSVP on WhatsApp' : 'Prepare RSVP email'}</button>
    <p class="rsvp-help" role="status"></p>`;

  const name = form.querySelector('#rsvp-name');
  const attendance = form.querySelector('#rsvp-attendance');
  const count = form.querySelector('#rsvp-count');
  const party = form.querySelector('#rsvp-party');
  const help = form.querySelector('.rsvp-help');

  const sync = () => {
    const attending = attendance.value === 'yes';
    party.hidden = !attending;
    count.disabled = !attending;
    count.required = attending;
  };
  attendance.addEventListener('change', sync);
  name.addEventListener('input', () => name.setCustomValidity(''));
  sync();

  if (hasWhatsApp) {
    help.textContent = `WhatsApp will open with your pre-filled RSVP to ${waRaw}. Please tap Send to confirm.`;
  } else if (validEmail) {
    help.textContent = 'Your email app will open with your reply. Please send the email to confirm your RSVP.';
  } else {
    help.textContent = 'You’re welcome to fill in your details. RSVP will be available once host contact details are added.';
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    name.setCustomValidity(name.value.trim() ? '' : 'Please enter your full name.');
    if (!form.reportValidity()) return;

    const guestName = name.value.trim();
    const attending = attendance.value === 'yes';
    const guestCount = attending ? String(Math.max(1, parseInt(count.value, 10) || 1)) : '0';

    if (hasWhatsApp) {
      const message = [
        `Hello ${names}!`,
        `Wedding RSVP — 23 December 2026 (Goa)`,
        '',
        `Name: ${guestName}`,
        `Attending: ${attending ? 'Yes' : 'No'}`,
        `Guest Count: ${guestCount}`
      ].join('\n');
      const waUrl = `https://wa.me/${waDigits}?text=${encodeURIComponent(message)}`;
      const opened = window.open(waUrl, '_blank', 'noopener,noreferrer');
      if (!opened) window.location.href = waUrl;
      help.textContent = `WhatsApp is opening with your RSVP (${attending ? `Yes, ${guestCount} guest${guestCount === '1' ? '' : 's'}` : 'No'}). Please tap Send in WhatsApp.`;
      return;
    }

    if (!validEmail) {
      help.textContent = 'The host’s RSVP contact is not available yet. Your reply has not been sent.';
      return;
    }

    const body = `Dear ${names},\n\nThank you for your kind invitation.\n\nGuest name: ${guestName}\nResponse: ${attending ? 'Yes — Joyfully accepts' : 'No — Regretfully declines'}\nNumber of guests attending: ${guestCount}\n\nWith warm wishes,\n${guestName}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(`Wedding RSVP — ${names}`)}&body=${encodeURIComponent(body)}`;
    help.textContent = 'Your reply is ready in your email app. Please press Send there to confirm your RSVP.';
  });
};
