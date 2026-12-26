import Link from 'next/link';
import { SITE, CATS, PRODUCTS } from '../lib/site';
import { CallLink, WaLink } from '../components/Links';
import ProductCard from '../components/ProductCard';
import PackArt from '../components/PackArt';
import Counter from '../components/Counter';

const WHY = [
  ['Focused ophthalmic portfolio', 'Every product is built for eye care, from everyday lubricants to prescription therapies.'],
  ['Complete therapeutic coverage', 'Lubrication, infection, inflammation and allergy are all covered in one range.'],
  ['BAK-free options', 'Preservative-conscious suspensions for patients who need them.'],
  ['Clear, honest information', 'Composition and pack details are listed plainly for every product.'],
  ['Easy to reach', 'Call or message us on WhatsApp for product details, samples and orders.'],
  ['Partnership friendly', 'We welcome distributors, franchise partners and clinic enquiries.'],
];

export default function Home() {
  const bak = PRODUCTS.filter((p) => p.bak).length;
  return (
    <>
      <header className="hero">
        <div className="aurora a1" /><div className="aurora a2" /><div className="aurora a3" />
        <div className="wrap hgrid">
          <div className="hcopy">
            <span className="pill">Ophthalmic range</span>
            <h1>Advanced eye care, <em>trusted</em> by specialists.</h1>
            <p className="lead">{SITE.name} brings together lubricant, antibiotic, anti-inflammatory and anti-allergy eye drops, formulated with clarity and care. {SITE.tagline}.</p>
            <div className="cta"><Link href="/products/" className="btn p">Explore products</Link><CallLink>Call us</CallLink><WaLink text="Hello Ocular Biovision, I would like to know more about your products." className="btn l">WhatsApp</WaLink></div>
          </div>
          <div className="stage" aria-hidden="true">
            <PackArt p={PRODUCTS[4]} className="fl f1" /><PackArt p={PRODUCTS[3]} className="fl f2" /><PackArt p={PRODUCTS[7]} className="fl f3" />
          </div>
        </div>
      </header>

      <div className="wrap stats rv">
        <div><b><Counter to={PRODUCTS.length} /></b><span>Eye-drop formulations</span></div>
        <div><b><Counter to={CATS.length} /></b><span>Therapeutic categories</span></div>
        <div><b><Counter to={bak} /></b><span>BAK-free suspensions</span></div>
        <div><b><Counter to={2} /></b><span>Pack sizes: 5 ml and 10 ml</span></div>
      </div>

      <section><div className="wrap">
        <div className="head rv"><span className="eyebrow">Therapeutic areas</span><h2>Care for every eye condition we serve</h2><p>Browse the range by category.</p></div>
        <div className="cats">{CATS.map((c, i) => <Link key={c.slug} href={`/products/#${c.slug}`} className="cat rv"><small>0{i + 1}</small><h3>{c.title}</h3><p>{c.blurb}</p><span>{PRODUCTS.filter((p) => p.cat === c.slug).length} products →</span></Link>)}</div>
      </div></section>

      <section className="tint"><div className="wrap">
        <div className="head rv"><span className="eyebrow">Featured</span><h2>From our ophthalmic range</h2></div>
        <div className="grid">{[PRODUCTS[4], PRODUCTS[0], PRODUCTS[3], PRODUCTS[7]].map((p) => <ProductCard key={p.slug} p={p} />)}</div>
        <div className="center rv"><Link href="/products/" className="btn p">View all products</Link></div>
      </div></section>

      <section><div className="wrap">
        <div className="head rv"><span className="eyebrow">Why Ocular Biovision</span><h2>Built around the needs of the clinic</h2></div>
        <div className="why">{WHY.map(([t, d], i) => <div className="wcard rv" key={t}><span>{i + 1}</span><h3>{t}</h3><p>{d}</p></div>)}</div>
      </div></section>

      <section><div className="wrap"><div className="band rv">
        <div><h2>Partner with Ocular Biovision</h2><p>Distributors, franchise partners and clinics: talk to our team about availability, samples and supply.</p></div>
        <div className="cta"><WaLink text="Hello, I would like to discuss a distribution / franchise partnership.">Message on WhatsApp</WaLink><CallLink className="btn white">Call now</CallLink></div>
      </div></div></section>
    </>
  );
}
