// Company facts used across the site. Leave a value as null until it is
// confirmed: empty facts are hidden on the live site and flagged in `npm run dev`.
export const company = {
  brand: 'Nacara',
  legalName: 'PT Nalar Cakra Rekacipta',
  email: 'info@nalarcipta.id' as string | null,
  phone: null as string | null,
  whatsapp: null as string | null, // digits only, e.g. 62812...
  address: 'Jl. Jurangmangu Barat No. 8H, Pondok Aren, Tangerang Selatan, Banten 15222' as string | null,
  founded: '2026-12-10' as string | null, // YYYY-MM-DD, written out in each language
  // Registration numbers shown on the company page. This repository is public:
  // do not add tax numbers here unless they are meant to be published.
  ahu: 'AHU-0098779.AH.01.01.TH 2026' as string | null,
  nib: '1112260077331' as string | null,
  // Social media: the full address of each profile, e.g. 'https://www.instagram.com/...'.
  // The WhatsApp icon uses the number above.
  instagram: null as string | null,
  x: null as string | null,
  tiktok: null as string | null,
  youtube: null as string | null,
  facebook: null as string | null,
  threads: null as string | null,
  linkedin: null as string | null,
  // Optional form backend (Formspree, Basin, ...). Without it the form opens
  // the visitor's mail app, addressed to `email`.
  formEndpoint: null as string | null,
};
