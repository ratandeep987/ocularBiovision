'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { SITE } from '../lib/site';
import { CallLink } from './Links';
const L = [['/', 'Home'], ['/about/', 'About'], ['/products/', 'Products'], ['/contact/', 'Contact']];
export default function Nav() {
  const p = usePathname(); const [sc, setSc] = useState(false); const [open, setOpen] = useState(false);
  useEffect(() => { const f = () => setSc(scrollY > 10); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f); }, []);
  useEffect(() => setOpen(false), [p]);
  const on = (h) => (h === '/' ? p === '/' : p.startsWith(h));
  return (
    <nav className={sc ? 'sc' : ''}><div className="wrap nav">
      <Link className="logo" href="/"><i>OB</i><span>{SITE.short}<small>Healthcare Pvt. Ltd.</small></span></Link>
      <div className={'menu' + (open ? ' open' : '')}>{L.map(([h, t]) => <Link key={h} href={h} className={on(h) ? 'on' : ''}>{t}</Link>)}</div>
      <div className="navcta"><CallLink className="btn o sm">Call us</CallLink><button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}><span /><span /><span /></button></div>
    </div></nav>
  );
}
