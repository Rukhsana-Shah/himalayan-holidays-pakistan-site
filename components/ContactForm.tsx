'use client';

import { useSearchParams } from 'next/navigation';
import type { FormEvent } from 'react';
import { CONTACT, PROGRAMS } from '@/lib/data';
import s from './ContactForm.module.css';

const PROGRAM_OPTIONS = [...PROGRAMS.map(p => p.name), 'Corporate Event'];

export default function ContactForm() {
  const params = useSearchParams();
  const wanted = params.get('program');
  const initialProgram = wanted && PROGRAM_OPTIONS.includes(wanted) ? wanted : '';
  const destination = params.get('destination');
  const initialMessage = params.get('message') ?? (destination ? `I'm interested in a trip to ${destination}.` : '');

  // No backend yet: hand the enquiry to the visitor's email app, pre-filled
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? '').trim();
    const program = get('program') || 'General enquiry';
    const body = [
      `Name: ${get('name')}`,
      `Email: ${get('email')}`,
      `Phone: ${get('phone') || '-'}`,
      `Country: ${get('country') || '-'}`,
      `Program: ${program}`,
      `Travel dates: ${get('dates') || '-'}`,
      `Group size: ${get('group') || '-'}`,
      '',
      get('message'),
    ].join('\n');
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Enquiry: ${program}`)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className={`card ${s.form}`} onSubmit={onSubmit}>
      <h2>Send an enquiry</h2>
      <p>We usually reply within one or two working days.</p>
      <div className={s.row}>
        <Field id="name" label="Full name"><input id="name" name="name" required autoComplete="name" /></Field>
        <Field id="email" label="Email"><input id="email" name="email" type="email" required autoComplete="email" /></Field>
      </div>
      <div className={s.row}>
        <Field id="phone" label={<>Phone <small>(optional)</small></>}><input id="phone" name="phone" type="tel" autoComplete="tel" /></Field>
        <Field id="country" label="Country"><input id="country" name="country" autoComplete="country-name" /></Field>
      </div>
      <Field id="program" label="Program of interest">
        <select id="program" name="program" defaultValue={initialProgram} key={initialProgram}>
          <option value="">Not sure yet — help me choose</option>
          {PROGRAM_OPTIONS.map(n => <option key={n}>{n}</option>)}
        </select>
      </Field>
      <div className={s.row}>
        <Field id="dates" label="Preferred travel dates"><input id="dates" name="dates" placeholder="e.g. June 2027" /></Field>
        <Field id="group" label="Group size"><input id="group" name="group" type="number" min={1} placeholder="2" /></Field>
      </div>
      <Field id="message" label="Message">
        <textarea id="message" name="message" placeholder="Tell us about your plans, interests and budget" defaultValue={initialMessage} key={initialMessage} />
      </Field>
      <button className="btn btn-gold" type="submit">Send Enquiry →</button>
      <p className={s.note}>Submitting opens your email app with the enquiry filled in, addressed to {CONTACT.email}.</p>
    </form>
  );
}

function Field({ id, label, children }: { id: string; label: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className={s.field}>
      <label htmlFor={id}>{label}</label>
      {children}
    </div>
  );
}
