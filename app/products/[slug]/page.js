import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PRODUCTS, catOf, SITE } from '../../../lib/site';
import { CallLink, WaLink } from '../../../components/Links';
import ProductImage from '../../../components/ProductImage';
import ProductCard from '../../../components/ProductCard';

export const generateStaticParams = () => PRODUCTS.map((p) => ({ slug: p.slug }));
export const generateMetadata = ({ params }) => {
  const p = PRODUCTS.find((x) => x.slug === params.slug);
  return p ? { title: `${p.name} – ${catOf(p).title} Eye Drops`, description: `${p.name}: ${p.comp}. ${p.about}` } : {};
};

export default function Product({ params }) {
  const p = PRODUCTS.find((x) => x.slug === params.slug);
  if (!p) notFound();
  const more = PRODUCTS.filter((x) => x.slug !== p.slug).sort((a, b) => (b.cat === p.cat) - (a.cat === p.cat)).slice(0, 3);
  const msg = `Hello, I would like details about ${p.name} (${p.comp}).`;
  return (
    <>
      <div className="wrap crumbs"><Link href="/">Home</Link> / <Link href="/products/">Products</Link> / <span>{p.name}</span></div>
      <section className="pdetail"><div className="wrap split">
        <ProductImage p={p} className="big rv" />
        <div className="rv">
          <div className="tags"><span className="tag">{catOf(p).title}</span><span className="tag g">{p.size}{p.bak ? ' · BAK-free' : ''}</span></div>
          <h1>{p.name}™</h1>
          <p className="lead">{p.about}</p>
          <ul className="ticks">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
          <div className="spec"><div><b>Composition</b><span>{p.comp}</span></div><div><b>Category</b><span>{catOf(p).title}</span></div><div><b>Pack size</b><span>{p.size}</span></div><div><b>Company</b><span>{SITE.name}</span></div></div>
          <div className="cta"><WaLink text={msg}>Enquire on WhatsApp</WaLink><CallLink>Call us</CallLink></div>
          <p className="note">For use only on the advice of a registered medical practitioner. Please refer to the approved prescribing information.</p>
        </div>
      </div></section>
      <section className="tint"><div className="wrap"><div className="head rv"><h2>More from the range</h2></div><div className="grid">{more.map((x) => <ProductCard key={x.slug} p={x} />)}</div></div></section>
    </>
  );
}
