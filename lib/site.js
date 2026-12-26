// ============ EDIT YOUR COMPANY DETAILS HERE ============
export const SITE = {
  name: 'Ocular Biovision Healthcare Pvt. Ltd.',
  short: 'Ocular Biovision',
  url: 'https://ocularbiovision.com',
  tagline: 'For a better life',
  whatsapp: '918340588226',          // country code + number (10 digits alone also works)
  phone: '+91 8340588226',           // shown on the site and used for the Call button
  email: 'info@ocularbiovision.com', // replace with your real email
  address: 'Bhola Bagan, Tatanagar, Jamshedpur, Chhota Gobindpur, 2nd Lane, Bhola Bagan, Jamshedpur-831015, Jharkhand',
  city: 'Bhola Bagan, Jamshedpur, Jharkhand',          // NEW
  hours: 'Mon – Sat, 10:00 AM – 6:00 PM',              // NEW (Justdial lists 10:00–18:00; confirm the days)
};
const digits = () => SITE.whatsapp.replace(/\D/g, '');
export const wa = (text) => `https://wa.me/${digits().length === 10 ? '91' + digits() : digits()}?text=${encodeURIComponent(text)}`;
export const tel = () => 'tel:' + SITE.phone.replace(/[^\d+]/g, '');
export const maps = () => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(SITE.address);

export const CATS = [
  { slug: 'lubricants', title: 'Lubricants', blurb: 'Comfort for dry, tired and irritated eyes.' },
  { slug: 'antibiotics', title: 'Antibiotics', blurb: 'Anti-infective eye drops for bacterial eye infections.' },
  { slug: 'antibiotic-steroid', title: 'Antibiotic + Steroid', blurb: 'Combination care where infection and inflammation occur together.' },
  { slug: 'nsaids', title: 'Anti-inflammatory', blurb: 'Targeted control of ocular pain and inflammation.' },
  { slug: 'anti-allergy', title: 'Anti-allergy', blurb: 'Relief from itching and other allergic eye symptoms.' },
];

// Product photos: put the file in /public/products and set image: '/products/moxigeo.jpg'. Until then a pack illustration is shown.
// Descriptions are general; please verify against your approved prescribing information.
export const PRODUCTS = [
  { slug: 'hyalu-soft', name: 'HYALU-SOFT', cat: 'lubricants', size: '10 ml', c1: '#6BBF3A', c2: '#1E6FD9', image: null,
    comp: 'Sodium Hyaluronate 0.1% w/v + Erythritol BP + CMC + Boric Acid + Borax + Sodium Hydroxide',
    about: 'A lubricating eye drop built around sodium hyaluronate 0.1% w/v, designed to keep the ocular surface moist and comfortable.',
    points: ['Sodium hyaluronate-based lubricant', 'Buffered with boric acid and borax', 'Convenient 10 ml pack'] },
  { slug: 'poly-g-ultra', name: 'POLY G ULTRA', cat: 'lubricants', size: '10 ml', c1: '#F58220', c2: '#1B6FB5', image: null,
    comp: 'Polyethylene Glycol 400 + Propylene Glycol 0.3% w/v',
    about: 'A lubricant eye drop combining polyethylene glycol 400 and propylene glycol to ease dryness and irritation.',
    points: ['Dual-agent lubricant formula', 'Soothes dry, irritated eyes', 'Convenient 10 ml pack'] },
  { slug: 'ocucmc', name: 'OCUCMC', cat: 'lubricants', size: '10 ml', c1: '#1E88E5', c2: '#0B4F9E', image: null,
    comp: 'Carboxymethylcellulose Sodium 0.5% w/v',
    about: 'Carboxymethylcellulose sodium 0.5% w/v lubricant eye drops that help restore comfort to the ocular surface.',
    points: ['Carboxymethylcellulose (CMC) 0.5%', 'Everyday dry eye comfort', 'Convenient 10 ml pack'] },
  { slug: 'nepavion', name: 'NEPAVION', cat: 'nsaids', size: '5 ml', bak: true, c1: '#F2B705', c2: '#1F2A8C', image: null,
    comp: 'Nepafenac 0.1% w/v ophthalmic suspension',
    about: 'Nepafenac 0.1% w/v, a non-steroidal anti-inflammatory ophthalmic suspension commonly prescribed for ocular pain and inflammation, such as after cataract surgery.',
    points: ['Nepafenac 0.1% NSAID suspension', 'BAK-free formulation', '5 ml pack'] },
  { slug: 'moxigeo', name: 'MOXIGEO', cat: 'antibiotics', size: '5 ml', c1: '#2B2E8C', c2: '#F28C28', image: null,
    comp: 'Moxifloxacin 0.5% w/v',
    about: 'Moxifloxacin 0.5% w/v, a fluoroquinolone antibiotic eye drop used for bacterial infections of the eye such as bacterial conjunctivitis.',
    points: ['Moxifloxacin 0.5% w/v', 'Broad-spectrum antibacterial action', '5 ml pack'] },
  { slug: 'moxigeo-lp', name: 'MOXIGEO-LP', cat: 'antibiotic-steroid', size: '5 ml', bak: true, c1: '#2B2E8C', c2: '#F28C28', image: null,
    comp: 'Moxifloxacin 0.5% w/v + Loteprednol Etabonate 0.5% w/v ophthalmic suspension',
    about: 'A fixed-dose combination of the antibiotic moxifloxacin and the corticosteroid loteprednol etabonate, for conditions where inflammation and infection risk occur together.',
    points: ['Antibiotic + corticosteroid in one bottle', 'BAK-free ophthalmic suspension', '5 ml pack'] },
  { slug: 'moxigeo-t', name: 'MOXIGEO-T', cat: 'antibiotics', size: '5 ml', c1: '#5B2C83', c2: '#F28C28', image: null,
    comp: 'Moxifloxacin 0.5% w/v + Tobramycin 0.3% w/v',
    about: 'A dual-antibiotic eye drop pairing moxifloxacin with tobramycin for wider antibacterial coverage.',
    points: ['Fluoroquinolone + aminoglycoside', 'Broader antibacterial coverage', '5 ml pack'] },
  { slug: 'olopop', name: 'OLOPOP', cat: 'anti-allergy', size: '5 ml', c1: '#F2B705', c2: '#0F7C7F', image: null,
    comp: 'Olopatadine 0.2% w/v + Benzalkonium Chloride 0.01% w/v',
    about: 'Olopatadine 0.2% w/v, an antihistamine eye drop used to relieve ocular itching associated with allergic conjunctivitis. Contains benzalkonium chloride 0.01% w/v as preservative.',
    points: ['Olopatadine 0.2% w/v', 'Targets allergic eye symptoms', '5 ml pack'] },
];
export const catOf = (p) => CATS.find((c) => c.slug === p.cat);