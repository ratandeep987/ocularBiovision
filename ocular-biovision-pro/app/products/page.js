import Explorer from '../../components/Explorer';
export const metadata = { title: 'Products', description: 'Browse the Ocular Biovision ophthalmic range: lubricant, antibiotic, antibiotic + steroid, anti-inflammatory and anti-allergy eye drops.' };
export default function Products() {
  return (
    <>
      <header className="phead"><div className="wrap"><span className="eyebrow">Our range</span><h1>Ophthalmic products</h1><p>Search by brand or ingredient, or filter by therapeutic category.</p></div></header>
      <section><div className="wrap"><Explorer /></div></section>
    </>
  );
}
