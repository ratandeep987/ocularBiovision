'use client';
import { useEffect, useState } from 'react';
import { CATS, PRODUCTS } from '../lib/site';
import ProductCard from './ProductCard';
// Search + category filter. Links like /products/#antibiotics pre-select a category.
export default function Explorer() {
  const [q, setQ] = useState(''); const [cat, setCat] = useState('all');
  useEffect(() => { const h = location.hash.slice(1); if (CATS.some((c) => c.slug === h)) setCat(h); }, []);
  const list = PRODUCTS.filter((p) => (cat === 'all' || p.cat === cat) && (p.name + p.comp + p.about).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <div className="filters">
        <input className="search" type="search" placeholder="Search by brand or ingredient…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search products" />
        <div className="chips">
          {[{ slug: 'all', title: 'All' }, ...CATS].map((c) => <button key={c.slug} className={'chip' + (cat === c.slug ? ' on' : '')} onClick={() => setCat(c.slug)}>{c.title}</button>)}
        </div>
      </div>
      <p className="count">{list.length} product{list.length === 1 ? '' : 's'}</p>
      <div className="grid">{list.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
      {!list.length && <p className="empty">No products match your search. Try another name or ingredient.</p>}
    </>
  );
}
