// shared.jsx — Content placeholders + small helpers for all 3 directions.
// All copy here is editable later; treat as scaffolding in PaJoKa voice.

const PJK_PRODUCTS = [
  {
    id: 'crema-terapeutica',
    accent: 'olive',
    nameEs: 'Crema Terapéutica',
    nameEn: 'Therapeutic Cream',
    tagEs: 'Para pies cansados y piel sensible',
    tagEn: 'For tired feet & sensitive skin',
    descEs: 'La fórmula que dio origen a PaJoKa. Nacida del cuidado de un hijo y madurada en lotes pequeños, alivia la piel desde la raíz.',
    descEn: 'The formula that gave birth to PaJoKa. Born from caring for a son and matured in small batches, it soothes skin from the root.',
    forEs: 'Toda la familia · Pieles muy secas',
    forEn: 'The whole family · Very dry skin',
    sizeEs: '50 ml · Lote 24A',
    keyEs: 'Caléndula · Cera de abeja · Aceite de almendra',
  },
  {
    id: 'balsamo-abuela',
    accent: 'rose',
    nameEs: 'Bálsamo de Abuela',
    nameEn: "Grandmother's Balm",
    tagEs: 'Receta heredada para manos y labios',
    tagEn: 'A heirloom recipe for hands & lips',
    descEs: 'Espeso, dulce, con olor a cocina de domingo. Honra una receta que ha pasado de manos a manos, generación tras generación.',
    descEn: 'Thick, sweet, with the scent of a Sunday kitchen. Honors a recipe passed hand to hand, generation after generation.',
    forEs: 'Manos · Labios · Codos',
    forEn: 'Hands · Lips · Elbows',
    sizeEs: '30 ml · Lote 24B',
    keyEs: 'Manteca de karité · Miel · Romero',
  },
  {
    id: 'aceite-petalo',
    accent: 'honey',
    nameEs: 'Aceite de Pétalo',
    nameEn: 'Petal Oil',
    tagEs: 'Brillo botánico para rostro',
    tagEn: 'Botanical glow for the face',
    descEs: 'Un aceite ligero, casi traslúcido, infusionado lentamente con pétalos cosechados al amanecer. Se absorbe sin huella.',
    descEn: 'A light, almost translucent oil slowly infused with petals harvested at dawn. Absorbs without a trace.',
    forEs: 'Rostro · Cuello · Pieles maduras',
    forEn: 'Face · Neck · Mature skin',
    sizeEs: '20 ml · Lote 24C',
    keyEs: 'Rosa mosqueta · Jojoba · Pétalo de calendula',
  },
  {
    id: 'jabon-hoja',
    accent: 'sky',
    nameEs: 'Jabón de Hoja',
    nameEn: 'Leaf Soap',
    tagEs: 'Limpieza suave, hecha en barra',
    tagEn: 'Gentle cleansing, made in a bar',
    descEs: 'Cortado a mano de una hornada lenta. Espuma cremosa, perfume a hierba fresca, sin sulfatos ni perfumes sintéticos.',
    descEn: 'Hand-cut from a slow batch. Creamy lather, fresh-herb scent, no sulfates or synthetic fragrance.',
    forEs: 'Cuerpo · Bebés · Piel reactiva',
    forEn: 'Body · Babies · Reactive skin',
    sizeEs: '90 g · Lote 24D',
    keyEs: 'Aceite de oliva · Hierbabuena · Avena',
  },
  {
    id: 'agua-raiz',
    accent: 'lime',
    nameEs: 'Agua de Raíz',
    nameEn: 'Root Water',
    tagEs: 'Tónico de hierbas para refrescar',
    tagEn: 'Herbal toning mist to refresh',
    descEs: 'Una destilación lenta de raíces y hojas. Refresca la piel después del sol, antes de dormir, en cualquier pausa del día.',
    descEn: 'A slow distillation of roots and leaves. Refreshes skin after the sun, before sleep, in any pause of the day.',
    forEs: 'Rostro · Cuerpo · Cabello',
    forEn: 'Face · Body · Hair',
    sizeEs: '100 ml · Lote 24E',
    keyEs: 'Manzanilla · Romero · Agua de cordillera',
  },
];

const PJK_VALUES = [
  { es: 'Artesanal', en: 'Hand-made', body: 'Cada fórmula se mezcla a mano, en lotes pequeños, en nuestra cocina-laboratorio.' },
  { es: 'Multigeneracional', en: 'Multigenerational', body: 'Pensado para todas las pieles y todas las edades — desde bebés hasta abuelitos.' },
  { es: 'Botánica latinoamericana', en: 'Latin American botany', body: 'Plantas, raíces y resinas de nuestra tierra. Sabiduría ancestral, ingredientes locales.' },
  { es: 'Ético y accesible', en: 'Ethical & accessible', body: 'Empaques amigables, precios conscientes. La belleza no debería ser un lujo.' },
];

const PJK_PROCESS = [
  { n: '01', es: 'Cosecha', en: 'Harvest', body: 'Recolectamos plantas y flores frescas en pequeñas fincas familiares al amanecer.' },
  { n: '02', es: 'Maceración', en: 'Maceration', body: 'Infusionamos lentamente los aceites con hojas y pétalos durante semanas.' },
  { n: '03', es: 'Mezcla', en: 'Blending', body: 'Pesamos cada ingrediente en lotes pequeños. Cada mezcla lleva un número de lote único.' },
  { n: '04', es: 'Envasado', en: 'Bottling', body: 'Llenamos a mano cada frasco. Lo etiquetamos, lo sellamos, y lo enviamos con cuidado.' },
];

const PJK_INGREDIENTS = [
  { es: 'Caléndula', en: 'Calendula', body: 'Antiinflamatoria, calmante, dorada como la miel del campo.' },
  { es: 'Manzanilla', en: 'Chamomile', body: 'Suaviza pieles reactivas. Crece silvestre en los altiplanos.' },
  { es: 'Cera de abeja', en: 'Beeswax', body: 'Sella humedad, aporta textura, hace cada bálsamo respirable.' },
  { es: 'Romero', en: 'Rosemary', body: 'Estimula la circulación. Aromático, persistente, ancestral.' },
  { es: 'Karité', en: 'Shea butter', body: 'La mantequilla de la abuela del mundo: nutre profundo y duradero.' },
  { es: 'Rosa mosqueta', en: 'Rose hip', body: 'Regenera y aclara. Se usa en nuestra zona desde hace siglos.' },
];

// — Section eyebrow with leaf glyph —
const Eyebrow = ({ children, color = 'var(--fg-3)' }) => (
  <div style={{
    display:'inline-flex', alignItems:'center', gap:8,
    fontFamily:'var(--font-body)', fontSize:11, fontWeight:600,
    letterSpacing:'0.28em', textTransform:'uppercase', color,
  }}>
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="M5 19c8 0 14-6 14-14-8 0-14 6-14 14z"/>
      <path d="M5 19c4-4 6-7 14-14"/>
    </svg>
    <span>{children}</span>
  </div>
);

// — Editorial divider with center leaf glyph —
const RuleOrnament = ({ glyph = 'leaf', color = 'rgba(67,41,24,0.3)' }) => (
  <div style={{ display:'flex', alignItems:'center', gap:14, color, margin:'0 auto', maxWidth:280 }}>
    <div style={{ flex:1, height:1, background:'currentColor' }}/>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      {glyph === 'leaf' && <><path d="M5 19c8 0 14-6 14-14-8 0-14 6-14 14z"/><path d="M5 19c4-4 6-7 14-14"/></>}
      {glyph === 'drop' && <path d="M12 3c-3 4-6 7-6 11a6 6 0 0 0 12 0c0-4-3-7-6-11z"/>}
      {glyph === 'flower' && <><circle cx="12" cy="12" r="3"/><path d="M12 4a4 4 0 0 1 4 4M12 4a4 4 0 0 0-4 4M20 12a4 4 0 0 1-4 4M20 12a4 4 0 0 0-4-4M12 20a4 4 0 0 1-4-4M12 20a4 4 0 0 0 4-4M4 12a4 4 0 0 1 4-4M4 12a4 4 0 0 0 4 4"/></>}
    </svg>
    <div style={{ flex:1, height:1, background:'currentColor' }}/>
  </div>
);

// — Small SVG glyphs (re-usable) —
const Glyph = ({ name = 'leaf', size = 24, stroke = 'currentColor', strokeWidth = 1.5, opacity = 1 }) => {
  const props = { width:size, height:size, viewBox:'0 0 24 24', fill:'none', stroke, strokeWidth, strokeLinecap:'round', strokeLinejoin:'round', style:{ opacity } };
  if (name === 'leaf')   return <svg {...props}><path d="M5 19c8 0 14-6 14-14-8 0-14 6-14 14z"/><path d="M5 19c4-4 6-7 14-14"/></svg>;
  if (name === 'drop')   return <svg {...props}><path d="M12 3c-3 4-6 7-6 11a6 6 0 0 0 12 0c0-4-3-7-6-11z"/></svg>;
  if (name === 'seed')   return <svg {...props}><path d="M12 3c4 0 7 3 7 7-2 6-7 11-7 11s-5-5-7-11c0-4 3-7 7-7z"/><path d="M12 6v14"/></svg>;
  if (name === 'flower') return <svg {...props}><circle cx="12" cy="12" r="2.5"/><path d="M12 4c2 0 3 2 3 4M12 4c-2 0-3 2-3 4M20 12c0 2-2 3-4 3M20 12c0-2-2-3-4-3M12 20c-2 0-3-2-3-4M12 20c2 0 3-2 3-4M4 12c0-2 2-3 4-3M4 12c0 2 2 3 4 3"/></svg>;
  if (name === 'jar')    return <svg {...props}><rect x="6" y="9" width="12" height="11" rx="1.5"/><path d="M8 9V6h8v3M9 6V4h6v2"/><path d="M9 13c1 1 2 1 3 0s2-1 3 0"/></svg>;
  return null;
};

const PJK_ACCENT_HEX = {
  olive: '#7e8424', rose: '#ebb7b0', honey: '#f5d38b', sky: '#bdc9d7', lime: '#f8f9e3',
};

Object.assign(window, {
  PJK_PRODUCTS, PJK_VALUES, PJK_PROCESS, PJK_INGREDIENTS, PJK_ACCENT_HEX,
  Eyebrow, RuleOrnament, Glyph,
});
