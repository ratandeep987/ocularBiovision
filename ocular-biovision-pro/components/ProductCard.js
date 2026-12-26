import Link from 'next/link';
import { catOf, wa } from '../lib/site';
import ProductImage from './ProductImage';
export default function ProductCard({ p }) {
  const href = `/products/${p.slug}/`;
  return (
    <article className="pcard rv">
      <Link href={href}><ProductImage p={p} /></Link>
      <div className="pbody">
        <div className="tags"><span className="tag">{catOf(p).title}</span><span className="tag g">{p.size}{p.bak ? ' · BAK-free' : ''}</span></div>
        <h3><Link href={href}>{p.name}™</Link></h3>
        <p>{p.about}</p>
        <div className="row"><Link href={href}>View details →</Link><a href={wa(`Hello, I would like details about ${p.name} (${p.comp}).`)} target="_blank" rel="noopener noreferrer">Enquire</a></div>
      </div>
    </article>
  );
}
