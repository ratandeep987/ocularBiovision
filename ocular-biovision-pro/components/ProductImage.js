import PackArt from './PackArt';
export default function ProductImage({ p, className = '' }) {
  return (
    <div className={'pimg ' + className} style={{ background: `linear-gradient(135deg,${p.c1}22,${p.c2}18)` }}>
      {p.image ? <img src={p.image} alt={p.name} /> : <PackArt p={p} className="art" />}
    </div>
  );
}
