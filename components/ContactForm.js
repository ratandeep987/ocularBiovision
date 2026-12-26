'use client';
import { useState } from 'react';
import { WaLink } from './Links';
export default function ContactForm() {
  const [f, set] = useState({ n: '', c: '', t: 'Product information', m: '' });
  const on = (k) => (e) => set({ ...f, [k]: e.target.value });
  const text = `Hello Ocular Biovision,\nName: ${f.n || '-'}\nClinic/City: ${f.c || '-'}\nInterested in: ${f.t}\n${f.m}`;
  return (
    <div className="form">
      <h3>Send an enquiry</h3>
      <label htmlFor="n">Your name</label><input id="n" placeholder="Dr. Sharma" value={f.n} onChange={on('n')} />
      <label htmlFor="c">Clinic / city</label><input id="c" placeholder="Bhubaneswar" value={f.c} onChange={on('c')} />
      <label htmlFor="t">I am interested in</label>
      <select id="t" value={f.t} onChange={on('t')}><option>Product information</option><option>Samples</option><option>Distribution / franchise</option><option>Something else</option></select>
      <label htmlFor="m">Message</label><textarea id="m" placeholder="How can we help?" value={f.m} onChange={on('m')} />
      <WaLink text={text} className="btn w full">Send on WhatsApp</WaLink>
    </div>
  );
}
