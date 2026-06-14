// home.jsx — Home page: Hero, Ticker, Collections, Trending, Testimonials, Newsletter, Instagram
const { useState, useEffect, useRef } = React;
const { Navbar, Footer, ProductCard, SectionHeader, PrimaryBtn, useApp,
        IconArrowRight, IconInstagram, IconChevronLeft, IconChevronRight } = window;

/* ─── Hero ──────────────────────────────────────────────────────── */
function Hero() {
  const { navigate } = useApp();
  const [slide, setSlide] = useState(0);
  const slides = [
    {
      image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1800&h=1000&auto=format&fit=crop&q=85",
      label: "SS 2026 COLLECTION",
      heading1: "Dressed",
      heading2: "for the night.",
      sub: "Where artisanship meets the modern silhouette.",
      filter: "all",
    },
    {
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1800&h=1000&auto=format&fit=crop&q=85",
      label: "EVENING EDIT",
      heading1: "Dressed",
      heading2: "for the night.",
      sub: "Opulent fabrics. Unforgettable moments.",
      filter: "maxi",
    },
    {
      image: "https://images.unsplash.com/photo-1483985988-d65a12952491?w=1800&h=1000&auto=format&fit=crop&q=85",
      label: "RESORT CAPSULE",
      heading1: "Sun,",
      heading2: "sea & style.",
      sub: "Light, luxurious pieces for warmer days.",
      filter: "maxi",
    },
  ];

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  const s = slides[slide];

  return (
    <section style={{ position:"relative", height:"100vh", minHeight:580, overflow:"hidden" }}>
      {/* Background images */}
      {slides.map((sl, i) => (
        <div key={i} style={{
          position:"absolute", inset:0,
          opacity: i === slide ? 1 : 0,
          transition:"opacity 1.2s ease",
        }}>
          <img src={sl.image} alt="" style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"center top" }} />
          <div style={{ position:"absolute", inset:0, background:"linear-gradient(105deg,rgba(10,6,2,0.78) 0%,rgba(10,6,2,0.38) 55%,rgba(10,6,2,0.10) 100%)" }} />
        </div>
      ))}

      {/* Content */}
      <div style={{ position:"relative", zIndex:2, height:"100%", display:"flex", flexDirection:"column", justifyContent:"center", padding:"0 8vw", paddingTop:68 }}>
        <div key={slide} style={{ animation:"fadeInUp 0.8s ease both" }}>
          <p style={{ fontFamily:"Jost", fontSize:11, fontWeight:600, letterSpacing:"0.22em", color:"#C5A468", marginBottom:20 }}>
            {s.label}
          </p>
          <h1 style={{
            fontFamily:"Cormorant Garamond, serif",
            fontSize:"clamp(56px,8.5vw,108px)",
            fontWeight:500, lineHeight:0.92, color:"#FAF9F7",
            marginBottom:12,
          }}>
            {s.heading1}<br/>
            <em style={{ fontStyle:"italic", fontWeight:300 }}>{s.heading2}</em>
          </h1>
          <p style={{ fontFamily:"Jost", fontSize:15, fontWeight:300, color:"rgba(250,249,247,0.78)", marginTop:20, marginBottom:36, maxWidth:380, lineHeight:1.65 }}>
            {s.sub}
          </p>
          <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
            <PrimaryBtn onClick={() => navigate("listing", { listFilter: s.filter })} light>
              SHOP NOW <IconArrowRight size={16} />
            </PrimaryBtn>
            <button onClick={() => navigate("listing", { listFilter:"all" })} style={{
              background:"transparent", border:"1.5px solid rgba(250,249,247,0.45)",
              color:"#FAF9F7", fontFamily:"Jost", fontSize:12, fontWeight:600,
              letterSpacing:"0.14em", padding:"14px 28px", borderRadius:6, cursor:"pointer",
              transition:"border-color 0.2s",
            }}>EXPLORE ALL</button>
          </div>
        </div>

        {/* Slide indicators */}
        <div style={{ position:"absolute", bottom:40, left:"8vw", display:"flex", gap:10 }}>
          {slides.map((_, i) => (
            <button key={i} onClick={() => setSlide(i)} style={{
              width: i === slide ? 28 : 8, height:3,
              background: i === slide ? "#C5A468" : "rgba(255,255,255,0.4)",
              border:"none", cursor:"pointer", borderRadius:2, padding:0,
              transition:"width 0.4s, background 0.3s",
            }} />
          ))}
        </div>

        {/* Scroll cue */}
        <div style={{ position:"absolute", bottom:38, right:"8vw", display:"flex", flexDirection:"column", alignItems:"center", gap:8 }}>
          <div style={{ width:1, height:48, background:"rgba(255,255,255,0.3)", animation:"fadeIn 2s 1s both" }} />
          <p style={{ fontFamily:"Jost", fontSize:9, letterSpacing:"0.18em", color:"rgba(255,255,255,0.45)", writingMode:"vertical-lr" }}>SCROLL</p>
        </div>
      </div>
    </section>
  );
}

/* ─── Ticker ────────────────────────────────────────────────────── */
function Ticker() {
  const items = ["FREE SHIPPING OVER $200","COMPLIMENTARY RETURNS","SECURE CHECKOUT","CRAFTED WITH CARE","SUSTAINABLE FASHION","SS 2026 COLLECTION NOW LIVE"];
  const text = [...items, ...items].join("   ·   ");
  return (
    <div style={{ background:"#1A1008", padding:"13px 0", overflow:"hidden" }}>
      <div className="marquee-track" style={{ fontFamily:"Jost", fontSize:10, fontWeight:500, letterSpacing:"0.16em", color:"#B8A99A", whiteSpace:"nowrap" }}>
        {[text, text].map((t, i) => <span key={i} style={{ paddingRight:60 }}>{t}</span>)}
      </div>
    </div>
  );
}

/* ─── Collections ───────────────────────────────────────────────── */
function Collections() {
  const { navigate } = useApp();
  const cols = window.COLLECTIONS;
  return (
    <section className="section" style={{ background:"#FAF9F7" }}>
      <div className="container">
        <SectionHeader label="CURATED FOR YOU" title="Shop by Collection" subtitle="Three worlds, one wardrobe. Find your story." />
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20 }}>
          {cols.map((c, i) => (
            <CollectionCard key={c.id} collection={c} delay={i * 100}
              onShop={() => navigate("listing", { listFilter: c.filter })} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CollectionCard({ collection: c, onShop, delay }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      onClick={onShop}
      style={{
        position:"relative", borderRadius:12, overflow:"hidden", cursor:"pointer",
        aspectRatio:"3/4",
        boxShadow: hov ? "0 16px 48px rgba(0,0,0,0.15)" : "0 4px 16px rgba(0,0,0,0.07)",
        transition:"box-shadow 0.35s, transform 0.35s",
        transform: hov ? "translateY(-4px)" : "none",
        animationDelay: `${delay}ms`,
      }}>
      <img src={c.image} alt={c.title} style={{
        width:"100%", height:"100%", objectFit:"cover",
        transition:"transform 0.7s ease",
        transform: hov ? "scale(1.06)" : "scale(1)",
      }} />
      <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top, rgba(10,6,2,0.75) 0%, rgba(10,6,2,0.2) 45%, transparent 70%)" }} />
      <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:"28px 24px",
        transform: hov ? "translateY(-4px)" : "translateY(0)", transition:"transform 0.35s" }}>
        <p style={{ fontFamily:"Jost", fontSize:10, letterSpacing:"0.16em", color:"#C5A468", marginBottom:6 }}>{c.subtitle.toUpperCase()}</p>
        <h3 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:26, fontWeight:500, color:"#FAF9F7", marginBottom:14, lineHeight:1.1 }}>{c.title}</h3>
        <span style={{
          fontFamily:"Jost", fontSize:11, fontWeight:600, letterSpacing:"0.13em",
          color:"#FAF9F7", display:"inline-flex", alignItems:"center", gap:8,
          borderBottom: hov ? "1px solid #C5A468" : "1px solid transparent",
          paddingBottom:2, transition:"border-color 0.25s",
        }}>{c.cta} <IconArrowRight size={14}/></span>
      </div>
    </div>
  );
}

/* ─── Trending Now ──────────────────────────────────────────────── */
function TrendingSection() {
  const { navigate } = useApp();
  const trending = window.PRODUCTS.filter(p => p.tags.includes("new") || p.tags.includes("bestseller")).slice(0, 4);
  return (
    <section className="section" style={{ background:"#F7F3EE" }}>
      <div className="container">
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:48, flexWrap:"wrap", gap:16 }}>
          <SectionHeader label="TRENDING NOW" title="The Season's Favourites" center={false} />
          <button onClick={() => navigate("listing",{listFilter:"all"})} style={{
            background:"none", border:"none", cursor:"pointer",
            fontFamily:"Jost", fontSize:12, fontWeight:500, letterSpacing:"0.12em",
            color:"#8C7B6E", textDecoration:"underline", textUnderlineOffset:4,
            whiteSpace:"nowrap",
          }}>View All Dresses</button>
        </div>
        <div className="grid-4">
          {trending.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  );
}

/* ─── Best Sellers ──────────────────────────────────────────────── */
function BestSellers() {
  const { navigate } = useApp();
  const bs = window.PRODUCTS.filter(p => p.tags.includes("bestseller"));
  return (
    <section className="section" style={{ background:"#FAF9F7" }}>
      <div className="container">
        <SectionHeader label="MOST LOVED" title="Best Sellers" subtitle="The pieces our customers return to, season after season." />
        <div className="grid-4">
          {bs.slice(0,4).map(p => <ProductCard key={p.id} product={p} />)}
        </div>
        <div style={{ textAlign:"center", marginTop:40 }}>
          <PrimaryBtn outline onClick={() => navigate("listing",{listFilter:"all"})}>
            SHOP ALL DRESSES <IconArrowRight size={16}/>
          </PrimaryBtn>
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials ──────────────────────────────────────────────── */
function Testimonials() {
  const [active, setActive] = useState(0);
  const data = window.TESTIMONIALS;
  useEffect(() => {
    const t = setInterval(() => setActive(a => (a+1) % data.length), 5200);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="section" style={{ background:"#1A1008" }}>
      <div className="container" style={{ maxWidth:900 }}>
        <SectionHeader label="CUSTOMER STORIES" title={<span style={{color:"#FAF9F7"}}>What They Say</span>} />
        <div style={{ position:"relative", minHeight:260 }}>
          {data.map((t, i) => (
            <div key={t.id} style={{
              position: i===active ? "relative" : "absolute",
              top:0, left:0, right:0,
              opacity: i===active ? 1 : 0,
              transition:"opacity 0.6s ease",
              pointerEvents: i===active ? "auto" : "none",
              textAlign:"center",
            }}>
              <div style={{ fontSize:48, color:"#C5A468", fontFamily:"Georgia,serif", lineHeight:0.8, marginBottom:20 }}>"</div>
              <p style={{ fontFamily:"Cormorant Garamond, serif", fontSize:"clamp(18px,2.2vw,26px)", fontWeight:300, color:"#F2EDE7", lineHeight:1.55, marginBottom:28, fontStyle:"italic" }}>
                {t.text}
              </p>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:14 }}>
                <div style={{ width:44, height:44, borderRadius:"50%", background:"#2D1B0E", display:"flex", alignItems:"center", justifyContent:"center",
                  fontFamily:"Cormorant Garamond, serif", fontSize:16, fontWeight:600, color:"#C5A468" }}>
                  {t.avatar}
                </div>
                <div style={{ textAlign:"left" }}>
                  <p style={{ fontFamily:"Jost", fontSize:13, fontWeight:500, color:"#FAF9F7", marginBottom:2 }}>{t.name}</p>
                  <p style={{ fontFamily:"Jost", fontSize:11, color:"#6B5744" }}>{t.location} · {t.product}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display:"flex", justifyContent:"center", gap:10, marginTop:36 }}>
          {data.map((_, i) => (
            <button key={i} onClick={() => setActive(i)} style={{
              width: i===active ? 24 : 7, height:7,
              borderRadius: i===active ? 4 : "50%",
              background: i===active ? "#C5A468" : "rgba(255,255,255,0.2)",
              border:"none", cursor:"pointer", padding:0,
              transition:"all 0.35s",
            }} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Instagram Gallery ─────────────────────────────────────────── */
function InstagramGallery() {
  const photos = window.INSTAGRAM_PHOTOS;
  return (
    <section style={{ background:"#FAF9F7", paddingBottom:80 }}>
      <div className="container">
        <div style={{ textAlign:"center", marginBottom:36 }}>
          <div style={{ display:"flex", justifyContent:"center", marginBottom:12, color:"#C5A468" }}>
            <IconInstagram size={34} />
          </div>
          <h2 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:32, fontWeight:400, color:"#1A1008", marginBottom:6 }}>
            @kanka.official
          </h2>
          <p style={{ fontFamily:"Jost", fontSize:12, color:"#8C7B6E" }}>Follow us for styling inspiration &amp; new arrivals</p>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(6,1fr)", gap:4 }}>
          {photos.map((src, i) => <InstaPhoto key={i} src={src} />)}
        </div>
      </div>
    </section>
  );
}

function InstaPhoto({ src }) {
  const [hov, setHov] = useState(false);
  return (
    <div className="img-1-1" onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ position:"relative", cursor:"pointer", borderRadius:6, overflow:"hidden" }}>
      <img src={src} alt="Instagram" style={{
        width:"100%", height:"100%", objectFit:"cover",
        transition:"transform 0.55s ease",
        transform: hov ? "scale(1.08)" : "scale(1)",
      }} />
      <div style={{
        position:"absolute", inset:0,
        background:"rgba(26,16,8,0.45)",
        display:"flex", alignItems:"center", justifyContent:"center",
        opacity: hov ? 1 : 0, transition:"opacity 0.3s",
      }}>
        <IconInstagram size={24} />
      </div>
    </div>
  );
}

/* ─── Brand Values strip ────────────────────────────────────────── */
function ValuesStrip() {
  const vals = [
    { icon:"✦", title:"Premium Quality", desc:"Only the finest fabrics sourced globally" },
    { icon:"♻", title:"Sustainable",     desc:"Crafted with the planet in mind" },
    { icon:"↩", title:"Free Returns",    desc:"30-day no-hassle return policy" },
    { icon:"⚡", title:"Fast Delivery",  desc:"Express shipping in 1–3 business days" },
  ];
  return (
    <div style={{ background:"#F7F3EE", borderTop:"1px solid #EDE8E0", borderBottom:"1px solid #EDE8E0" }}>
      <div className="container" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", padding:"36px 40px" }}>
        {vals.map((v, i) => (
          <div key={i} style={{ textAlign:"center", padding:"8px 16px", borderRight: i<3 ? "1px solid #E8E0D5" : "none" }}>
            <div style={{ fontSize:20, marginBottom:10 }}>{v.icon}</div>
            <p style={{ fontFamily:"Jost", fontSize:12, fontWeight:600, letterSpacing:"0.08em", color:"#1A1008", marginBottom:4 }}>{v.title}</p>
            <p style={{ fontFamily:"Jost", fontSize:12, color:"#8C7B6E", lineHeight:1.5 }}>{v.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── HomePage ──────────────────────────────────────────────────── */
function HomePage() {
  return (
    <div className="page-enter">
      <Navbar transparent={true} />
      <Hero />
      <Ticker />
      <ValuesStrip />
      <Collections />
      <TrendingSection />
      <Testimonials />
      <BestSellers />
      <InstagramGallery />
      <Footer />
    </div>
  );
}

Object.assign(window, { HomePage });
