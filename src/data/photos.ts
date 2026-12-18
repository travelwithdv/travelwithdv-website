// DV's own photographs: descriptive alt text, sizes and responsive WebP versions.
// The .webp files (1400px and 700px "-sm") are made from the original .jpg in public/photos.
// When adding a photo: add the .jpg, create both .webp sizes, then add a line to `alt` and `size`.

export const alt: Record<string, string> = {
  'aarti.jpg': 'Priests performing the evening Ganga aarti with fire lamps on the ghats of Varanasi',
  'camel-fair.jpg': 'Camel herders and their camels on the sand at the Pushkar Camel Fair, Rajasthan',
  'camel-sunset.jpg': 'Two camel riders silhouetted against the setting sun in the Thar Desert, Rajasthan',
  'drummers.jpg': 'Chenda drummers in white mundu leading a temple festival procession in Kerala',
  'dv-mural.jpg': 'Digvijay Singh Jagat (DV), tour leader from Udaipur, beside a painted wall in Rajasthan',
  'dv-pangong-portrait.jpg': 'Digvijay Singh Jagat (DV), founder of Travel with DV, at Pangong Lake in Ladakh',
  'dv-portrait.jpg': 'Portrait of Digvijay Singh Jagat (DV), licensed tour leader from Udaipur',
  'elephant.jpg': 'Caparisoned temple elephants with gold headdresses at a Kerala temple festival',
  'fishing.jpg': 'A fisherman casting a round net from a wooden boat at dawn in Kerala',
  'g-brokpa.jpg': 'DV with Brokpa women in flower headdresses in the Dah Hanu villages of Ladakh',
  'g-children.jpg': 'DV with village children on a cultural tour in India',
  'g-colonnade.jpg': 'DV walking a carved temple colonnade with his camera',
  'g-herders.jpg': 'DV with herders in the Rajasthan desert',
  'g-ladakh.jpg': 'DV among the mountains of Ladakh',
  'g-monastery.jpg': 'DV at a Buddhist monastery in the Indian Himalaya',
  'g-sadhu.jpg': 'DV with a sadhu at his ashram',
  'g-safari.jpg': 'DV waiting for the light on a wildlife safari drive',
  'g-saltpans.jpg': 'DV on the white salt pans of the Rann of Kutch, Gujarat',
  'g-taglangla.jpg': 'DV at Taglang La, one of the highest road passes in Ladakh',
  'g-tribal-odisha.jpg': 'DV sharing photographs with tribal women in a village in Odisha',
  'g-village.jpg': 'DV on a painted village doorstep in rural India',
  'gavri.jpg': 'Bhil performers in costume and leaf garlands at the Gavri folk ritual near Udaipur',
  'gujarat-fair.jpg': 'Tribal men and women in bright clothes at a village fair in Gujarat',
  'hero.jpg': 'Sunrise over the Ganges and the ghats of Varanasi',
  'kashmir.jpg': 'Portrait of a Kashmiri woman in a pink headscarf, Srinagar',
  'kathakali.jpg': 'Kathakali dancers in green face make-up and full costume, Kerala',
  'kumbh.jpg': 'A sadhu with ash-covered skin at the Kumbh Mela',
  'ladakh.jpg': 'Buddhist monks above the Indus valley in Ladakh',
  'moustache.jpg': 'Rajasthani man with a striped turban and a long white moustache',
  'pangong.jpg': 'The blue water of Pangong Lake below the mountains of Ladakh',
  'rajasthan.jpg': 'Portrait of a Rajasthani man in a red and yellow turban at sunset',
  'rann.jpg': 'The white salt desert of the Rann of Kutch, Gujarat',
  'smiles.jpg': 'Two smiling women in purple saris on a cultural tour in India',
  'theyyam.jpg': 'A Theyyam performer in a towering red headdress and painted face, North Kerala',
  'thiksey.jpg': 'Thiksey Monastery on its hilltop above the Indus valley, Ladakh',
  'tiger.jpg': 'A Bengal tiger at a waterhole in Ranthambore National Park, Rajasthan',
  'tribal.jpg': 'Tribal man with white dotted face paint at a festival in central India',
  'varanasi-sadhu.jpg': 'A sadhu in saffron robes seated on the ghats of Varanasi',
};

// Width and height of the 1400px .webp version (for layout stability).
const size: Record<string, [number, number]> = {"aarti.jpg": [1400, 933], "camel-fair.jpg": [1400, 933], "camel-sunset.jpg": [1400, 781], "drummers.jpg": [1400, 788], "dv-mural.jpg": [1400, 868], "dv-pangong-portrait.jpg": [1092, 1365], "dv-portrait.jpg": [634, 960], "elephant.jpg": [1400, 1400], "fishing.jpg": [1400, 933], "g-brokpa.jpg": [1000, 1250], "g-children.jpg": [1000, 1250], "g-colonnade.jpg": [640, 800], "g-herders.jpg": [1000, 1250], "g-ladakh.jpg": [1000, 1250], "g-monastery.jpg": [590, 738], "g-sadhu.jpg": [1000, 1250], "g-safari.jpg": [1000, 1250], "g-saltpans.jpg": [619, 774], "g-taglangla.jpg": [1000, 1250], "g-tribal-odisha.jpg": [1000, 1250], "g-village.jpg": [1000, 1250], "gavri.jpg": [1400, 933], "gujarat-fair.jpg": [1400, 933], "hero.jpg": [1400, 933], "kashmir.jpg": [1200, 1800], "kathakali.jpg": [1400, 933], "kumbh.jpg": [1400, 788], "ladakh.jpg": [1400, 933], "moustache.jpg": [1400, 933], "pangong.jpg": [1400, 933], "rajasthan.jpg": [1400, 933], "rann.jpg": [1400, 895], "smiles.jpg": [1400, 930], "theyyam.jpg": [1400, 1254], "thiksey.jpg": [1400, 933], "tiger.jpg": [1400, 933], "tribal.jpg": [1400, 933], "varanasi-sadhu.jpg": [1400, 788]};
// Originals wider than 1400px, offered as the top size for large, high-density screens.
const big = new Set(['aarti.jpg', 'camel-fair.jpg', 'camel-sunset.jpg', 'drummers.jpg', 'dv-mural.jpg', 'elephant.jpg', 'fishing.jpg', 'gavri.jpg', 'gujarat-fair.jpg', 'hero.jpg', 'kathakali.jpg', 'kumbh.jpg', 'ladakh.jpg', 'moustache.jpg', 'pangong.jpg', 'rajasthan.jpg', 'rann.jpg', 'smiles.jpg', 'theyyam.jpg', 'thiksey.jpg', 'tiger.jpg', 'tribal.jpg', 'varanasi-sadhu.jpg']);

const local = (f: string) => !/^https?:/.test(f) && f.endsWith('.jpg') && f in size;
const stem = (f: string) => `/photos/${f.replace(/\.jpg$/, '')}`;

/** Alt text for a photo, optionally prefixed with page context. */
export const altOf = (f: string, context?: string) => {
  const a = alt[f] ?? '';
  return context ? (a ? `${a} (${context})` : context) : a;
};

/** Attributes for an <img>: WebP src, srcset, sizes, width, height and alt. */
export const img = (f: string, sizes = '100vw', context?: string) => {
  if (!local(f)) return { src: /^https?:/.test(f) ? f : `/photos/${f}`, alt: altOf(f, context) };
  const [w, h] = size[f];
  const set = [`${stem(f)}-sm.webp 700w`, `${stem(f)}.webp ${w}w`];
  if (big.has(f)) set.push(`/photos/${f} 1800w`);
  return { src: `${stem(f)}.webp`, srcset: set.join(', '), sizes, width: w, height: h, alt: altOf(f, context) };
};

/** Small WebP for hover previews. */
export const thumb = (f: string) => (local(f) ? `${stem(f)}-sm.webp` : `/photos/${f}`);
