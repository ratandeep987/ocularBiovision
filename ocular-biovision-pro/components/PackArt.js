// Pack illustration in each brand's colours. Replaced automatically when a real photo is set in lib/site.js
export default function PackArt({ p, className }) {
  const id = 'g' + p.slug, n = p.name, fs = n.length > 10 ? 8.5 : n.length > 8 ? 10 : 12;
  return (
    <svg viewBox="0 0 120 160" className={className} role="img" aria-label={`${p.name} pack`}>
      <defs><linearGradient id={id} x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor={p.c1} /><stop offset="1" stopColor={p.c2} /></linearGradient></defs>
      <rect x="14" y="8" width="92" height="144" rx="10" fill="#fff" stroke="#D5DEEC" />
      <rect x="14" y="8" width="92" height="46" rx="10" fill={`url(#${id})`} />
      <rect x="14" y="40" width="92" height="14" fill={`url(#${id})`} />
      <text x="60" y="36" textAnchor="middle" fontSize={fs} fontWeight="800" fill="#fff" fontFamily="Arial,sans-serif">{n}</text>
      <path d="M60 68c10 14 14 21 14 28a14 14 0 0 1-28 0c0-7 4-14 14-28Z" fill={`url(#${id})`} opacity=".9" />
      <text x="60" y="124" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#12285C" fontFamily="Arial,sans-serif">Eye Drops</text>
      <text x="60" y="139" textAnchor="middle" fontSize="7.5" fill="#5A6A82" fontFamily="Arial,sans-serif">{p.size}</text>
    </svg>
  );
}
