import { SITE, CATS } from '../../lib/site';
import { CallLink, WaLink } from '../../components/Links';
export const metadata = { title: 'About Us', description: 'Ocular Biovision Healthcare Pvt. Ltd. is a pharmaceutical company in Jamshedpur focused on ophthalmic care.' };

const VALUES = [['Customer satisfaction', 'Our products matter, and so does the experience of every doctor, pharmacist and partner we serve.'], ['Courteous support', 'Our team answers queries promptly and politely, every time.'], ['Scientific rigour', 'We rely on established pharmacology and clear, accurate product information.'], ['Growth with integrity', 'We are expanding our range and reach, and we do it honestly.']];
export default function About() {
  return (
    <>
      <header className="phead"><div className="wrap"><span className="eyebrow">About us</span><h1>Dedicated to the science of sight</h1><p>{SITE.name}, based in {SITE.city}.</p></div></header>
      <section><div className="wrap split">
        <div className="rv">
          <h2>Who we are</h2>
          <p>{SITE.name} is a pharmaceutical company based in {SITE.city}, focused on ophthalmic care. We offer eye care professionals a dependable range of eye drops covering lubrication, infection control, inflammation and allergy.</p>
          <p>Customer satisfaction is as important to us as our products. Our team is committed to prompt, courteous support, and we are happy to answer any question about our range.</p>
          <p>We are continuing to grow, with plans to widen our product line and serve a larger client base across the region and beyond.</p>
          <p><b>{SITE.tagline}.</b></p>
        </div>
        <div className="panel rv"><h3>At a glance</h3><ul className="ticks"><li>Based in {SITE.city}</li><li>Working hours: {SITE.hours}</li><li>Dedicated ophthalmic portfolio</li><li>{CATS.length} therapeutic categories</li><li>Lubricants, antibiotics, steroid combination, NSAID and anti-allergy</li></ul></div>
      </div></section>
      <section className="tint"><div className="wrap two">
        <div className="mv rv"><h3>Our mission</h3><p>To provide scientifically sound, dependable and accessible ophthalmic medicines that help protect and restore vision.</p></div>
        <div className="mv rv"><h3>Our vision</h3><p>To be a trusted name in eye care, recognised by doctors and patients for quality, service and integrity.</p></div>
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