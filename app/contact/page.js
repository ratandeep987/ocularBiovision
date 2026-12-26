import { SITE, tel, maps } from '../../lib/site';
import ContactForm from '../../components/ContactForm';
import { CallLink, WaLink } from '../../components/Links';
export const metadata = { title: 'Contact', description: 'Call, WhatsApp or email Ocular Biovision Healthcare in Jamshedpur for product information, samples, distribution and franchise enquiries.' };

const FAQ = [
  ['What are your working hours?', `We are available ${SITE.hours}. Messages sent on WhatsApp outside these hours will be answered when we reopen.`],
  ['How can I get product information or samples?', 'Message us on WhatsApp or call us. Tell us your name, clinic and the products you are interested in, and our team will get back to you.'],
  ['Do you work with distributors and franchise partners?', 'Yes. Use the form or WhatsApp button and choose "Distribution / franchise" so we can route your enquiry correctly.'],
  ['Are your products available without a prescription?', 'Many of our products are prescription medicines and must be used only on the advice of a registered medical practitioner. Lubricants may be used as directed on the pack.'],
  ['Where can I read the full prescribing information?', 'Please refer to the leaflet inside the pack, or ask us and we will share the details.'],
];
export default function Contact() {
  return (
    <>
      <header className="phead"><div className="wrap"><span className="eyebrow">Contact</span><h1>We would love to hear from you</h1><p>Call, message or email. Choose whichever is easiest.</p></div></header>
      <section><div className="wrap cgrid">
        <div className="cinfo rv">
          <a className="cbox" href={tel()}><b>Call us</b><span>{SITE.phone}</span></a>
          <a className="cbox" href={`https://wa.me/${SITE.whatsapp.replace(/\D/g, '').replace(/^(\d{10})$/, '91$1')}`} target="_blank" rel="noopener noreferrer"><b>WhatsApp</b><span>Chat with our team</span></a>
          <a className="cbox" href={`mailto:${SITE.email}`}><b>Email</b><span>{SITE.email}</span></a>
          <a className="cbox" href={maps()} target="_blank" rel="noopener noreferrer"><b>Address</b><span>{SITE.address}</span></a>
          <div className="cbox"><b>Working hours</b><span>{SITE.hours}</span></div>
          <div className="cta"><CallLink>Call now</CallLink><WaLink text="Hello Ocular Biovision, I have an enquiry.">WhatsApp</WaLink></div>
        </div>
        <div className="rv"><ContactForm /></div>
      </div></section>
      <section className="tint"><div className="wrap narrow">
        <div className="head rv"><span className="eyebrow">FAQ</span><h2>Frequently asked questions</h2></div>
        {FAQ.map(([q, a]) => <details className="faq rv" key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </div></section>
    </>
  );
}