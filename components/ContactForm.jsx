'use client';

import { useState } from 'react';
import { SITE } from '@/data/site';

// Design-ready form. To make it send, connect handleSubmit to your email
// service or an API route (for example app/api/contact/route.js).
export default function ContactForm({ compact = false, subject = '' }) {
  const [note, setNote] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    if (!f.checkValidity()) {
      f.reportValidity();
      const phone = f.elements.phone;
      setNote(phone && !phone.validity.valid
        ? 'Please enter a valid 10-digit phone number.'
        : 'Please fill in every field before sending.');
      return;
    }
    setNote(`Thank you. This form is not connected yet. For now, email ${SITE.email} or call ${SITE.phones[0]}.`);
  };
  return (
    <form className={'contact' + (compact ? ' compact' : '')} onSubmit={handleSubmit} noValidate>
      {!compact && (
        <>
          <h2>Your details</h2>
          <p className="muted">Let us know how to get back to you.</p>
        </>
      )}
      <div className="two">
        <label>Full name<input name="name" autoComplete="name" required /></label>
        <label>Phone Number<input
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="10-digit mobile number"
            maxLength={10}
            pattern="[0-9]{10}"
            title="Enter a 10-digit phone number"
            required
            onInput={(e) => { e.currentTarget.value = e.currentTarget.value.replace(/\D/g, '').slice(0, 10); }}
          /></label>
      </div>
      <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
      <label>Subject<input name="subject" defaultValue={subject} placeholder="e.g. 5 kW rooftop quote" required /></label>
      <label>How can we help?<textarea name="message" required /></label>
      <button className="btn" type="submit">Send message</button>
      {note && <div className="form-note" role="status">{note}</div>}
    </form>
  );
}
