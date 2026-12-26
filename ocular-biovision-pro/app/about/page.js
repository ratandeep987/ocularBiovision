import { SITE, CATS } from '../../lib/site';
import { CallLink, WaLink } from '../../components/Links';
export const metadata = { title: 'About Us', description: 'Learn about Ocular Biovision Healthcare Pvt. Ltd., a pharmaceutical company focused on ophthalmic care.' };

const VALUES = [['Patient first', 'Every formulation decision starts with comfort and safety for the patient.'], ['Scientific rigour', 'We rely on established pharmacology and clear, accurate product information.'], ['Integrity', 'Honest communication with doctors, pharmacists and partners.'], ['Accessibility', 'Quality ophthalmic care that reaches the clinics that need it.']];
export default function About() {
  return (
    <>
      <header className="phead"><div className="wrap"><span className="eyebrow">About us</span><h1>Dedicated to the science of sight</h1><p>{SITE.name} is a pharmaceutical company focused on ophthalmic care.</p></div></header>
      <section><div className="wrap split">
        <div className="rv"><h2>Who we are</h2><p>We develop and market a focused range of eye drops covering lubrication, infection control, inflammation and allergy. Our portfolio is designed to give eye care professionals dependable options for the conditions they see every day.</p><p>Our approach is simple: clear information, consistent quality and responsive support for the doctors, pharmacists and partners who work with us.</p><p><b>{SITE.tagline}.</b></p></div>
        <div className="panel rv"><h3>At a glance</h3><ul className="ticks"><li>Dedicated ophthalmic portfolio</li><li>{CATS.length} therapeutic categories</li><li>Lubricants, antibiotics, steroid combinations, NSAID and anti-allergy</li><li>BAK-free suspensions available</li></ul></div>
      </div></section>
      <section className="tint"><div className="wrap two">
        <div className="mv rv"><h3>Our mission</h3><p>To provide scientifically sound, dependable and accessible ophthalmic medicines that help protect and restore vision.</p></div>
        <div className="mv rv"><h3>Our vision</h3><p>To be a trusted name in eye care, recognised by doctors and patients for quality and integrity.</p></div>
      </div></section>
      <section><div className="wrap">
        <div className="head rv"><span className="eyebrow">What we stand for</span><h2>Our values</h2></div>
        <div className="why four">{VALUES.map(([t, d], i) => <div className="wcard rv" key={t}><span>{i + 1}</span><h3>{t}</h3><p>{d}</p></div>)}</div>
      </div></section>
      <section className="tint"><div className="wrap two">
        <div className="mv rv"><h3>Research & development</h3><p>We continually evaluate formulations and therapeutic gaps in ophthalmology so that our range stays relevant to what clinicians need.</p></div>
        <div className="mv rv"><h3>Quality</h3><p>Quality is a commitment at every stage, from raw material selection to packaging and supply, with attention to safety, efficacy and consistency.</p></div>
      </div></section>
      <section><div className="wrap"><div className="band rv"><div><h2>Let us work together</h2><p>Questions about our range or a partnership? We would be glad to hear from you.</p></div><div className="cta"><WaLink text="Hello Ocular Biovision, I would like to connect with your team.">WhatsApp us</WaLink><CallLink className="btn white">Call now</CallLink></div></div></div></section>
    </>
  );
}
