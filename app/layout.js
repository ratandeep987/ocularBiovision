import Link from 'next/link';
import './globals.css';
import { SITE, CATS, tel } from '../lib/site';
import Nav from '../components/Nav';
import Reveal from '../components/Reveal';
import { CallLink, WaLink, PhoneIcon, WaIcon } from '../components/Links';

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'Ocular Biovision Healthcare | Ophthalmic Eye Drops', template: '%s | Ocular Biovision' },
  description: 'Ocular Biovision Healthcare Pvt. Ltd. offers a focused ophthalmic range: lubricant, antibiotic, anti-inflammatory and anti-allergy eye drops.',
  openGraph: { title: 'Ocular Biovision Healthcare', description: 'Ophthalmic eye drops. For a better life.', url: SITE.url, siteName: SITE.name, type: 'website' },
};
export const viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <div className="topbar"><div className="wrap"><span>{SITE.tagline} · Ophthalmic range</span><span><a href={tel()}>{SITE.phone}</a> &nbsp;|&nbsp; <a href={`mailto:${SITE.email}`}>{SITE.email}</a></span></div></div>
        <Nav />
        {children}
        <footer>
          <div className="wrap fgrid">
            <div><div className="logo light"><i>OB</i><span>{SITE.short}<small>Healthcare Pvt. Ltd.</small></span></div><p>A pharmaceutical company focused on ophthalmic care, {SITE.tagline.toLowerCase()}.</p></div>
            <div><h4>Products</h4>{CATS.map((c) => <Link key={c.slug} href={`/products/#${c.slug}`}>{c.title}</Link>)}</div>
            <div><h4>Company</h4><Link href="/about/">About us</Link><Link href="/products/">All products</Link><Link href="/contact/">Contact</Link></div>
           <div><h4>Contact</h4><a href={tel()}>{SITE.phone}</a><a href={`mailto:${SITE.email}`}>{SITE.email}</a><span>{SITE.address}</span><span>{SITE.hours}</span></div>
          </div>
          <div className="wrap legal"><p>Product information on this website is intended for healthcare professionals. Prescription medicines should be used only on the advice of a registered medical practitioner.</p><p>© 2026 {SITE.name}. All rights reserved.</p></div>
        </footer>
        <div className="fabs"><a className="fab c" href={tel()} aria-label="Call us"><PhoneIcon /></a><a className="fab w" href={`https://wa.me/${SITE.whatsapp.replace(/\D/g, '').replace(/^(\d{10})$/, '91$1')}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp us"><WaIcon /></a></div>
        <Reveal />
      </body>
    </html>
  );
}
