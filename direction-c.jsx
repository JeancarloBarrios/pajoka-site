// direction-c.jsx — "Modern Heritage"
// Bold large type, asymmetric layouts, dark cacao moments,
// editorial magazine energy. Less ornament, more typographic confidence.

const C_Nav = () => (
  <div style={{ position:'sticky', top:0, zIndex:5, background:'rgba(243,236,228,0.92)', backdropFilter:'blur(14px) saturate(140%)', WebkitBackdropFilter:'blur(14px) saturate(140%)', borderBottom:'1px solid rgba(67,41,24,0.1)', color:'var(--pjk-cacao)' }}>
    <div style={{ maxWidth:1140, margin:'0 auto', padding:'16px clamp(20px, 5vw, 40px)', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
      <div style={{ display:'flex', alignItems:'center', gap:14 }}>
        <Glyph name="leaf" size={20} stroke="var(--pjk-olive)"/>
        <span style={{ fontFamily:'var(--font-display)', fontWeight:400, fontSize:26, letterSpacing:'-0.01em' }}>PaJoKa</span>
      </div>
      <div className="pjk-c-nav-links" style={{ display:'flex', gap:32, fontFamily:'var(--font-body)', fontSize:11, fontWeight:600, letterSpacing:'0.28em', textTransform:'uppercase', color:'var(--fg-2)' }}>
        {[
          { href:'#historia', label:'Historia' },
          { href:'#linea',    label:'Línea' },
          { href:'#proceso',  label:'Proceso' },
          { href:'#origen',   label:'Origen' },
          { href:'#contacto', label:'Contacto' },
        ].map(l => (
          <a key={l.href} href={l.href} style={{ color:'inherit', textDecoration:'none' }}>{l.label}</a>
        ))}
      </div>
      <div style={{ display:'flex', gap:14, alignItems:'center', fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.22em', color:'var(--fg-3)' }}>
        <span>ES</span><span style={{ opacity:0.4 }}>/</span><span>EN</span>
      </div>
    </div>
  </div>
);

const C_Hero = () => (
  <section style={{ background:'linear-gradient(180deg, var(--pjk-honey) 0%, #f6e2b6 55%, var(--pjk-cream) 100%)', color:'var(--pjk-cacao)', padding:'clamp(48px, 8vw, 80px) clamp(20px, 5vw, 40px) 0', position:'relative', overflow:'hidden' }}>
    <div style={{ maxWidth:1140, margin:'0 auto' }}>
      <div className="pjk-c-grid-2cols" style={{ display:'grid', gridTemplateColumns:'7fr 5fr', gap:48, alignItems:'end', minHeight:560 }}>
        <div>
          <div style={{ display:'flex', alignItems:'center', gap:12, fontFamily:'var(--font-mono)', fontSize:11, letterSpacing:'0.28em', color:'var(--pjk-olive)', marginBottom:32 }}>
            <span>—</span>
            <span>EDICIÓN 01 / GUATEMALA / 2026</span>
          </div>
          <h1 style={{
            fontFamily:'var(--font-display)', fontWeight:300, fontSize:'clamp(48px, 12vw, 148px)', lineHeight:0.92,
            letterSpacing:'-0.035em', color:'var(--pjk-cacao)', margin:'0 0 32px',
          }}>
            Cuidado<br/>
            <em style={{ fontStyle:'italic', color:'var(--pjk-olive)', fontWeight:400 }}>botánico</em>,<br/>
            hecho a mano.
          </h1>
          <div style={{ display:'flex', gap:48, alignItems:'flex-end', maxWidth:560, paddingBottom:48 }}>
            <p style={{ fontFamily:'var(--font-display)', fontStyle:'italic', fontWeight:300, fontSize:22, lineHeight:1.4, color:'var(--fg-2)', margin:0 }}>
              Cinco fórmulas mezcladas en una cocina-laboratorio en Guatemala. Para toda piel, toda edad.
            </p>
          </div>
        </div>
        <div style={{ position:'relative', alignSelf:'stretch', display:'flex', flexDirection:'column', justifyContent:'flex-end' }}>
          <image-slot id="c-hero" placeholder="Foto vertical: producto + planta" fit="cover"
            style={{ width:'100%', height:'clamp(360px, 60vw, 560px)', borderRadius:'var(--r-lg) var(--r-lg) 0 0' }}>
          </image-slot>
        </div>
      </div>
      <div className="pjk-c-grid-4" style={{ borderTop:'1px solid rgba(67,41,24,0.2)', padding:'18px 0', marginTop:0, display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:24, fontFamily:'var(--font-mono)', fontSize:11, letterSpacing:'0.18em', textTransform:'uppercase', color:'var(--fg-2)' }}>
        <div><span style={{ color:'var(--pjk-olive)', marginRight:8 }}>01</span>Artesanal</div>
        <div><span style={{ color:'var(--pjk-olive)', marginRight:8 }}>02</span>5 Fórmulas</div>
        <div><span style={{ color:'var(--pjk-olive)', marginRight:8 }}>03</span>Lotes pequeños</div>
        <div><span style={{ color:'var(--pjk-olive)', marginRight:8 }}>04</span>Bebés a abuelitos</div>
      </div>
    </div>
  </section>
);

const C_Story = () => (
  <section id="historia" style={{ padding:'clamp(64px, 10vw, 140px) clamp(20px, 5vw, 40px)', background:'var(--pjk-cream)' }}>
    <div className="pjk-c-grid-1-11" style={{ maxWidth:1140, margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 11fr', gap:48 }}>
      <div className="pjk-c-chapter-ribbon" style={{ fontFamily:'var(--font-mono)', fontSize:11, letterSpacing:'0.22em', textTransform:'uppercase', color:'var(--fg-3)', writingMode:'vertical-rl', transform:'rotate(180deg)' }}>
        Capítulo 01 — Origen
      </div>
      <div className="pjk-c-grid-2cols" style={{ display:'grid', gridTemplateColumns:'7fr 5fr', gap:64 }}>
        <div>
          <h2 style={{ fontFamily:'var(--font-display)', fontWeight:400, fontSize:'clamp(40px, 8vw, 88px)', lineHeight:1.0, letterSpacing:'-0.025em', margin:'0 0 40px', color:'var(--pjk-cacao)' }}>
            Una marca que <em style={{ fontStyle:'italic', color:'var(--pjk-olive)' }}>nació</em> al cuidar a un hijo.
          </h2>
          <div className="pjk-c-cols-2" style={{ columnCount:2, columnGap:32, fontFamily:'var(--font-body)', fontSize:16, lineHeight:1.7, color:'var(--fg-2)' }}>
            <p style={{ marginTop:0 }}>
              En 2019, Katherine Garby formuló una crema en su cocina para
              aliviar los dolores crónicos que su hijo de diez años sentía por
              sus pies planos. Esa fórmula se convirtió en el primer producto
              de PaJoKa.
            </p>
            <p>
              Dos años después, la pequeña comunidad alrededor de la marca
              empezó a donar la misma crema a personas de bajos recursos. El
              cuidado de la piel dejó de ser rutina para volverse legado.
            </p>
          </div>
        </div>
        <div>
          <image-slot id="c-story" placeholder="Retrato de Katherine" fit="cover"
            style={{ width:'100%', height:'clamp(360px, 55vw, 520px)', borderRadius:'var(--r-lg)' }}>
          </image-slot>
          <div style={{ marginTop:20, padding:'20px 0', borderTop:'1px solid rgba(67,41,24,0.18)' }}>
            <div style={{ fontFamily:'var(--font-script)', fontSize:32, color:'var(--pjk-cacao)', lineHeight:1 }}>Katherine Garby</div>
            <div style={{ fontFamily:'var(--font-mono)', fontSize:11, letterSpacing:'0.22em', textTransform:'uppercase', color:'var(--fg-3)', marginTop:6 }}>
              Fundadora · Founder
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const C_Quote = () => (
  <section style={{ padding:'clamp(56px, 10vw, 120px) clamp(20px, 5vw, 40px)', background:'var(--pjk-honey)', position:'relative', overflow:'hidden' }}>
    <div className="pjk-c-grid-1-11" style={{ maxWidth:1100, margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 11fr', gap:48 }}>
      <div style={{ fontFamily:'var(--font-display)', fontWeight:300, fontSize:'clamp(72px, 14vw, 160px)', lineHeight:0.7, color:'var(--pjk-cacao)', opacity:0.4 }}>"</div>
      <div>
        <p style={{ fontFamily:'var(--font-display)', fontStyle:'italic', fontWeight:300, fontSize:'clamp(28px, 5.5vw, 54px)', lineHeight:1.15, color:'var(--pjk-cacao)', margin:'0 0 32px', letterSpacing:'-0.01em' }}>
          El cuidado de la piel no es una rutina, sino un legado multigeneracional y un símbolo de amor propio.
        </p>
        <div style={{ display:'flex', alignItems:'center', gap:20 }}>
          <div style={{ width:60, height:1, background:'var(--pjk-cacao)' }}/>
          <div style={{ fontFamily:'var(--font-body)', fontSize:12, fontWeight:600, letterSpacing:'0.28em', textTransform:'uppercase', color:'var(--pjk-cacao)' }}>
            Katherine Garby — Fundadora
          </div>
        </div>
      </div>
    </div>
  </section>
);

const C_Values = () => (
  <section style={{ padding:'clamp(64px, 10vw, 140px) clamp(20px, 5vw, 40px)', background:'var(--pjk-cream)' }}>
    <div style={{ maxWidth:1140, margin:'0 auto' }}>
      <div className="pjk-c-grid-1-11" style={{ display:'grid', gridTemplateColumns:'1fr 11fr', gap:48, marginBottom:64 }}>
        <div style={{ fontFamily:'var(--font-mono)', fontSize:11, letterSpacing:'0.22em', textTransform:'uppercase', color:'var(--fg-3)' }}>
          Cap. 02
        </div>
        <h2 style={{ fontFamily:'var(--font-display)', fontWeight:400, fontSize:'clamp(40px, 8vw, 88px)', lineHeight:1.0, letterSpacing:'-0.025em', margin:0, color:'var(--pjk-cacao)' }}>
          Lo que <em style={{ fontStyle:'italic', color:'var(--pjk-rose)' }}>creemos</em>.
        </h2>
      </div>
      <div style={{ display:'flex', flexDirection:'column' }}>
        {PJK_VALUES.map((v,i) => (
          <div key={i} className="pjk-c-grid-value" style={{
            display:'grid', gridTemplateColumns:'1fr 4fr 7fr', gap:48, alignItems:'baseline',
            padding:'36px 0', borderTop:'1px solid rgba(67,41,24,0.18)',
            ...(i === PJK_VALUES.length-1 ? { borderBottom:'1px solid rgba(67,41,24,0.18)' } : {}),
          }}>
            <div style={{ fontFamily:'var(--font-mono)', fontSize:13, letterSpacing:'0.22em', color:'var(--pjk-olive)' }}>0{i+1} / 04</div>
            <h3 style={{ fontFamily:'var(--font-display)', fontWeight:400, fontSize:'clamp(28px, 4.5vw, 44px)', letterSpacing:'-0.02em', color:'var(--pjk-cacao)', margin:0 }}>
              {v.es}
              <span style={{ fontFamily:'var(--font-display)', fontStyle:'italic', fontWeight:300, fontSize:24, color:'var(--fg-3)', marginLeft:14 }}>· {v.en}</span>
            </h3>
            <p style={{ fontFamily:'var(--font-body)', fontSize:17, lineHeight:1.7, color:'var(--fg-2)', margin:0 }}>
              {v.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const C_ProductCard = ({ p, i, big }) => (
  <a style={{
    display:'flex', flexDirection:'column', textDecoration:'none', color:'inherit',
    background:'var(--pjk-white)', border:'1px solid rgba(67,41,24,0.1)', borderRadius:'var(--r-lg)',
    overflow:'hidden', position:'relative',
  }}>
    <div style={{
      background: PJK_ACCENT_HEX[p.accent],
      height: big ? 360 : 220, display:'grid', placeItems:'center', position:'relative',
    }}>
      <image-slot id={`c-prod-${p.id}`} placeholder={p.nameEs} fit="contain"
        style={{ width:'70%', height:'70%', borderRadius:'var(--r-md)', background:'transparent' }}>
      </image-slot>
      <div style={{ position:'absolute', top:14, left:16, fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.22em', color:'rgba(67,41,24,0.7)' }}>
        N° 0{i+1}
      </div>
      <div style={{ position:'absolute', top:14, right:16 }}>
        <Glyph name={['leaf','drop','flower','seed','jar'][i % 5]} size={20} stroke="var(--pjk-cacao)" opacity={0.55}/>
      </div>
    </div>
    <div style={{ padding: big ? '28px 28px 28px' : '20px 22px' }}>
      <div style={{ fontFamily:'var(--font-body)', fontSize:11, fontWeight:600, letterSpacing:'0.22em', textTransform:'uppercase', color:'var(--fg-3)', marginBottom:8 }}>
        {p.tagEs}
      </div>
      <h3 style={{ fontFamily:'var(--font-display)', fontWeight:400, fontSize: big ? 38 : 28, lineHeight:1.05, color:'var(--pjk-cacao)', margin:'0 0 4px', letterSpacing:'-0.015em' }}>
        {p.nameEs}
      </h3>
      <div style={{ fontFamily:'var(--font-display)', fontStyle:'italic', fontWeight:300, fontSize: big ? 18 : 15, color:'var(--fg-3)', marginBottom: big ? 16 : 10 }}>
        {p.nameEn}
      </div>
      {big && (
        <p style={{ fontFamily:'var(--font-body)', fontSize:14, lineHeight:1.6, color:'var(--fg-2)', margin:'0 0 14px' }}>
          {p.descEs}
        </p>
      )}
      <div style={{ paddingTop:12, borderTop:'1px solid rgba(67,41,24,0.1)', fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.18em', color:'var(--fg-3)' }}>
        {p.sizeEs}
      </div>
    </div>
  </a>
);

const C_Products = () => (
  <section id="linea" style={{ padding:'clamp(64px, 10vw, 140px) clamp(20px, 5vw, 40px)', background:'var(--pjk-cream-2)' }}>
    <div style={{ maxWidth:1140, margin:'0 auto' }}>
      <div className="pjk-c-grid-1-11" style={{ display:'grid', gridTemplateColumns:'1fr 11fr', gap:48, marginBottom:56 }}>
        <div style={{ fontFamily:'var(--font-mono)', fontSize:11, letterSpacing:'0.22em', textTransform:'uppercase', color:'var(--fg-3)' }}>
          Cap. 03
        </div>
        <div>
          <h2 style={{ fontFamily:'var(--font-display)', fontWeight:400, fontSize:'clamp(40px, 8vw, 88px)', lineHeight:1.0, letterSpacing:'-0.025em', margin:'0 0 14px', color:'var(--pjk-cacao)' }}>
            La línea, en <em style={{ fontStyle:'italic', color:'var(--pjk-honey)' }}>cinco</em>.
          </h2>
          <p style={{ fontFamily:'var(--font-display)', fontStyle:'italic', fontWeight:300, fontSize:22, color:'var(--fg-2)', maxWidth:560, margin:0 }}>
            Cada producto se prepara en lotes pequeños, se etiqueta a mano y se firma con un número de lote único.
          </p>
        </div>
      </div>
      {/* asymmetric grid: first product big + 2 small | bottom row of 2 */}
      <div className="pjk-c-grid-products" style={{ display:'grid', gridTemplateColumns:'2fr 1fr 1fr', gap:24, marginBottom:24 }}>
        <C_ProductCard p={PJK_PRODUCTS[0]} i={0} big/>
        <div style={{ display:'flex', flexDirection:'column', gap:24 }}>
          <C_ProductCard p={PJK_PRODUCTS[1]} i={1}/>
          <C_ProductCard p={PJK_PRODUCTS[2]} i={2}/>
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:24 }}>
          <C_ProductCard p={PJK_PRODUCTS[3]} i={3}/>
          <C_ProductCard p={PJK_PRODUCTS[4]} i={4}/>
        </div>
      </div>
    </div>
  </section>
);

const C_Featured = () => {
  const p = PJK_PRODUCTS[0]; // featured: Crema Terapéutica (the origin product)
  return (
    <section id="origen" style={{ padding:0, background:'var(--pjk-rose)', color:'var(--pjk-cacao)' }}>
      <div className="pjk-c-grid-2cols" style={{ maxWidth:1140, margin:'0 auto', padding:'clamp(56px, 10vw, 120px) clamp(20px, 5vw, 40px)', display:'grid', gridTemplateColumns:'6fr 6fr', gap:64, alignItems:'center' }}>
        <div>
          <div style={{ fontFamily:'var(--font-mono)', fontSize:11, letterSpacing:'0.28em', color:'var(--pjk-cacao)', marginBottom:24 }}>
            EL ORIGEN — N° 01
          </div>
          <h2 style={{ fontFamily:'var(--font-display)', fontWeight:300, fontSize:'clamp(48px, 9vw, 88px)', lineHeight:0.96, letterSpacing:'-0.03em', margin:'0 0 20px', color:'var(--pjk-cacao)' }}>
            <em style={{ fontStyle:'italic', color:'var(--pjk-olive)', fontWeight:400 }}>Crema</em><br/>Terapéutica
          </h2>
          <p style={{ fontFamily:'var(--font-display)', fontStyle:'italic', fontWeight:300, fontSize:22, color:'var(--fg-2)', margin:'0 0 28px', maxWidth:480 }}>
            La fórmula que dio origen a la marca. Espesa, herbal, mezclada despacio. La que se sigue donando hoy.
          </p>
          <div style={{ display:'grid', gridTemplateColumns:'auto 1fr', columnGap:24, rowGap:14, fontFamily:'var(--font-body)', fontSize:14 }}>
            <div style={{ fontWeight:600, letterSpacing:'0.22em', textTransform:'uppercase', color:'var(--pjk-olive)', fontSize:11 }}>Para</div>
            <div style={{ color:'var(--fg-2)' }}>{p.forEs}</div>
            <div style={{ fontWeight:600, letterSpacing:'0.22em', textTransform:'uppercase', color:'var(--pjk-olive)', fontSize:11 }}>Botánicos</div>
            <div style={{ color:'var(--fg-2)' }}>{p.keyEs}</div>
            <div style={{ fontWeight:600, letterSpacing:'0.22em', textTransform:'uppercase', color:'var(--pjk-olive)', fontSize:11 }}>Tamaño</div>
            <div style={{ color:'var(--fg-2)', fontFamily:'var(--font-mono)' }}>{p.sizeEs}</div>
          </div>
        </div>
        <div>
          <image-slot id="c-featured" placeholder="Foto: Crema Terapéutica" fit="cover"
            style={{ width:'100%', height:'clamp(360px, 60vw, 560px)', borderRadius:'var(--r-lg)' }}>
          </image-slot>
        </div>
      </div>
    </section>
  );
};

const C_Process = () => (
  <section id="proceso" style={{ padding:'clamp(64px, 10vw, 140px) clamp(20px, 5vw, 40px)', background:'var(--pjk-cream)' }}>
    <div style={{ maxWidth:1140, margin:'0 auto' }}>
      <div className="pjk-c-grid-1-11" style={{ display:'grid', gridTemplateColumns:'1fr 11fr', gap:48, marginBottom:64 }}>
        <div style={{ fontFamily:'var(--font-mono)', fontSize:11, letterSpacing:'0.22em', textTransform:'uppercase', color:'var(--fg-3)' }}>
          Cap. 04
        </div>
        <div>
          <h2 style={{ fontFamily:'var(--font-display)', fontWeight:400, fontSize:'clamp(40px, 8vw, 88px)', lineHeight:1.0, letterSpacing:'-0.025em', margin:'0 0 12px', color:'var(--pjk-cacao)' }}>
            De la <em style={{ fontStyle:'italic', color:'var(--pjk-olive)' }}>cosecha</em><br/>al frasco.
          </h2>
        </div>
      </div>
      <div className="pjk-c-grid-4" style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:0, borderTop:'1px solid rgba(67,41,24,0.2)', borderBottom:'1px solid rgba(67,41,24,0.2)' }}>
        {PJK_PROCESS.map((s,i) => (
          <div key={i} style={{
            padding:'40px 28px', borderRight: i<3 ? '1px solid rgba(67,41,24,0.12)' : 'none',
            display:'flex', flexDirection:'column', gap:16,
          }}>
            <div style={{ fontFamily:'var(--font-display)', fontWeight:300, fontSize:'clamp(56px, 8vw, 80px)', lineHeight:1, color:'var(--pjk-olive)' }}>
              {s.n}
            </div>
            <h4 style={{ fontFamily:'var(--font-display)', fontWeight:400, fontSize:30, color:'var(--pjk-cacao)', margin:0, letterSpacing:'-0.015em' }}>
              {s.es}
            </h4>
            <div style={{ fontFamily:'var(--font-body)', fontSize:11, fontWeight:600, letterSpacing:'0.22em', textTransform:'uppercase', color:'var(--fg-4)' }}>{s.en}</div>
            <p style={{ fontFamily:'var(--font-body)', fontSize:14, lineHeight:1.65, color:'var(--fg-2)', margin:0 }}>{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const C_Heritage = () => (
  <section style={{ padding:'clamp(64px, 10vw, 140px) clamp(20px, 5vw, 40px)', background:'var(--pjk-lime)' }}>
    <div style={{ maxWidth:1140, margin:'0 auto' }}>
      <div className="pjk-c-grid-1-11" style={{ display:'grid', gridTemplateColumns:'1fr 11fr', gap:48, marginBottom:48 }}>
        <div style={{ fontFamily:'var(--font-mono)', fontSize:11, letterSpacing:'0.22em', textTransform:'uppercase', color:'var(--fg-3)' }}>
          Cap. 05
        </div>
        <div className="pjk-c-grid-2cols" style={{ display:'grid', gridTemplateColumns:'7fr 5fr', gap:48, alignItems:'end' }}>
          <h2 style={{ fontFamily:'var(--font-display)', fontWeight:400, fontSize:'clamp(40px, 8vw, 88px)', lineHeight:1.0, letterSpacing:'-0.025em', margin:0, color:'var(--pjk-cacao)' }}>
            Plantas de la <em style={{ fontStyle:'italic', color:'var(--pjk-olive)' }}>tierra</em>.
          </h2>
          <p style={{ fontFamily:'var(--font-display)', fontStyle:'italic', fontWeight:300, fontSize:20, lineHeight:1.5, color:'var(--fg-2)', margin:0 }}>
            Trabajamos con pequeños productores latinoamericanos. Cada ingrediente lleva un nombre y una historia.
          </p>
        </div>
      </div>
      <div className="pjk-c-grid-6" style={{ display:'grid', gridTemplateColumns:'repeat(6, 1fr)', gap:0, background:'var(--pjk-white)', border:'1px solid rgba(67,41,24,0.12)', borderRadius:'var(--r-lg)', overflow:'hidden' }}>
        {PJK_INGREDIENTS.map((ing,i) => (
          <div key={i} style={{
            padding:'28px 20px', borderRight: i<5 ? '1px solid rgba(67,41,24,0.08)' : 'none',
            display:'flex', flexDirection:'column', gap:12, minHeight:240,
          }}>
            <Glyph name={['leaf','flower','drop','seed','leaf','flower'][i]} size={26} stroke="var(--pjk-olive)"/>
            <h4 style={{ fontFamily:'var(--font-display)', fontStyle:'italic', fontWeight:400, fontSize:24, color:'var(--pjk-cacao)', margin:0 }}>{ing.es}</h4>
            <div style={{ fontFamily:'var(--font-body)', fontSize:10, fontWeight:600, letterSpacing:'0.22em', textTransform:'uppercase', color:'var(--fg-4)' }}>{ing.en}</div>
            <p style={{ fontFamily:'var(--font-body)', fontSize:13, lineHeight:1.55, color:'var(--fg-2)', margin:0 }}>{ing.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const C_Contact = () => (
  <section id="contacto" style={{ padding:'clamp(64px, 10vw, 140px) clamp(20px, 5vw, 40px)', background:'var(--pjk-sky)' }}>
    <div style={{ maxWidth:1140, margin:'0 auto' }}>
      <div className="pjk-c-grid-1-11" style={{ display:'grid', gridTemplateColumns:'1fr 11fr', gap:48, marginBottom:56 }}>
        <div style={{ fontFamily:'var(--font-mono)', fontSize:11, letterSpacing:'0.22em', textTransform:'uppercase', color:'var(--fg-3)' }}>
          Cap. 06
        </div>
        <div className="pjk-c-grid-2cols" style={{ display:'grid', gridTemplateColumns:'7fr 5fr', gap:48, alignItems:'end' }}>
          <h2 style={{ fontFamily:'var(--font-display)', fontWeight:400, fontSize:'clamp(40px, 8vw, 88px)', lineHeight:1.0, letterSpacing:'-0.025em', margin:0, color:'var(--pjk-cacao)' }}>
            Donde <em style={{ fontStyle:'italic', color:'var(--pjk-olive)' }}>encontrarnos</em>.
          </h2>
          <p style={{ fontFamily:'var(--font-display)', fontStyle:'italic', fontWeight:300, fontSize:20, color:'var(--fg-2)', margin:0 }}>
            Antigua Guatemala. Cita previa, café, conversación.
          </p>
        </div>
      </div>
      <div className="pjk-c-grid-4" style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:18 }}>
        {[
          { eyebrow:'Estudio', title:'Antigua', body:'Guatemala · Cita previa', glyph:'jar' },
          { eyebrow:'Email', title:'hola@pajoka.gt', body:'Respuesta en 24–48 h', glyph:'drop' },
          { eyebrow:'Instagram', title:'@pajoka.gt', body:'Detrás de cámaras', glyph:'instagram' },
          { eyebrow:'Comunidad', title:'Programa de donación', body:'Crema para todos', glyph:'leaf' },
        ].map((c,i) => (
          <div key={i} style={{ padding:32, background:'var(--pjk-white)', border:'1px solid rgba(67,41,24,0.12)', borderRadius:'var(--r-lg)', minHeight:200, display:'flex', flexDirection:'column', justifyContent:'space-between' }}>
            {c.glyph === 'instagram' ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--pjk-olive)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.6" fill="var(--pjk-olive)"/>
              </svg>
            ) : <Glyph name={c.glyph} size={22} stroke="var(--pjk-olive)"/>}
            <div>
              <div style={{ fontFamily:'var(--font-body)', fontSize:11, fontWeight:600, letterSpacing:'0.22em', textTransform:'uppercase', color:'var(--fg-3)', marginBottom:6 }}>{c.eyebrow}</div>
              <div style={{ fontFamily:'var(--font-display)', fontWeight:400, fontSize:24, color:'var(--pjk-cacao)', margin:'2px 0 6px', letterSpacing:'-0.01em' }}>{c.title}</div>
              <div style={{ fontFamily:'var(--font-body)', fontSize:13, color:'var(--fg-2)' }}>{c.body}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const C_Footer = () => (
  <footer style={{ background:'var(--pjk-cacao)', color:'rgba(243,236,228,0.85)', padding:'clamp(56px, 8vw, 80px) clamp(20px, 5vw, 40px) 36px' }}>
    <div style={{ maxWidth:1140, margin:'0 auto' }}>
      <div className="pjk-c-grid-footer" style={{ display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr', gap:48, paddingBottom:48, borderBottom:'1px solid rgba(243,236,228,0.18)' }}>
        <div>
          <div style={{ fontFamily:'var(--font-display)', fontWeight:300, fontSize:'clamp(40px, 6vw, 64px)', color:'var(--pjk-cream)', lineHeight:0.95, letterSpacing:'-0.02em' }}>PaJoKa.</div>
          <p style={{ fontFamily:'var(--font-display)', fontStyle:'italic', fontWeight:300, fontSize:18, color:'rgba(243,236,228,0.7)', marginTop:14, maxWidth:340 }}>
            Cuidado artesanal hecho a mano en Guatemala. Desde bebés hasta abuelitos.
          </p>
        </div>
        {[
          { title:'Línea', items:['Crema Terapéutica','Bálsamo de Abuela','Aceite de Pétalo','Jabón de Hoja','Agua de Raíz'] },
          { title:'Marca', items:['Historia','Proceso','Origen','Comunidad'] },
          { title:'Contacto', items:['Antigua, Guatemala','hola@pajoka.gt','@pajoka.gt','Facebook'] },
        ].map((c,i) => (
          <div key={i}>
            <div style={{ fontFamily:'var(--font-body)', fontSize:11, fontWeight:600, letterSpacing:'0.28em', textTransform:'uppercase', color:'var(--pjk-honey)', marginBottom:14 }}>{c.title}</div>
            <ul style={{ listStyle:'none', padding:0, margin:0, display:'flex', flexDirection:'column', gap:8, fontFamily:'var(--font-body)', fontSize:13, color:'rgba(243,236,228,0.85)' }}>
              {c.items.map((it,j) => <li key={j}>{it}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div style={{ paddingTop:24, display:'flex', justifyContent:'space-between', fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.22em', color:'rgba(243,236,228,0.55)' }}>
        <span>© 2026 PAJOKA · GUATEMALA</span>
        <span>HECHO A MANO · MADE BY HAND</span>
      </div>
    </div>
  </footer>
);

const DirectionC = () => (
  <div style={{ background:'var(--pjk-cream)', color:'var(--pjk-cacao)', width:1200 }}>
    <C_Nav/>
    <C_Hero/>
    <C_Quote/>
    <C_Products/>
    <C_Values/>
    <C_Featured/>
    <C_Story/>
    <C_Process/>
    <C_Heritage/>
    <C_Contact/>
    <C_Footer/>
  </div>
);

Object.assign(window, { DirectionC });
