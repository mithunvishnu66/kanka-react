// components.jsx — Shared UI: Contexts, Navbar, Footer, ProductCard, Icons
const { useState, useEffect, useContext, createContext, useRef, useCallback } = React;

/* ─── Contexts ─────────────────────────────────────────────────── */
const CartContext = createContext(null);
const AppContext = createContext(null);
function useCart() {return useContext(CartContext);}
function useApp() {return useContext(AppContext);}

/* ─── Icons ─────────────────────────────────────────────────────── */
function IconSearch({ size = 20, color = "currentColor" }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>;
}
function IconUser({ size = 20 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>;
}
function IconBag({ size = 20 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>;
}
function IconMenu({ size = 22 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></svg>;
}
function IconX({ size = 20 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>;
}
function IconChevronRight({ size = 16 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><polyline points="9 18 15 12 9 6" /></svg>;
}
function IconChevronLeft({ size = 16 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><polyline points="15 18 9 12 15 6" /></svg>;
}
function IconHeart({ size = 18, filled = false }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "#C5A468" : "none"} stroke={filled ? "#C5A468" : "currentColor"} strokeWidth="1.5" strokeLinecap="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>;
}
function IconCheck({ size = 16 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="20 6 9 17 4 12" /></svg>;
}
function IconArrowRight({ size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>;
}
function IconInstagram({ size = 20 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4.5" /><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" /></svg>;
}

/* ─── StarRating ────────────────────────────────────────────────── */
function StarRating({ rating, size = 14, showCount, count }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <div style={{ display: "flex", gap: 2 }}>
        {[1, 2, 3, 4, 5].map((i) =>
        <svg key={i} width={size} height={size} viewBox="0 0 24 24"
        fill={i <= Math.round(rating) ? "#C5A468" : "none"}
        stroke={i <= Math.round(rating) ? "#C5A468" : "#DDD0C0"}
        strokeWidth="1.5">
            <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
          </svg>
        )}
      </div>
      {showCount && <span style={{ fontFamily: "Jost", fontSize: 12, color: "#8C7B6E" }}>({count})</span>}
    </div>);

}

/* ─── ProductCard ───────────────────────────────────────────────── */
function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { navigate } = useApp();
  const [hovered, setHovered] = useState(false);
  const [wished, setWished] = useState(false);
  const [added, setAdded] = useState(false);

  function handleAdd(e) {
    e.stopPropagation();
    addToCart({ id: product.id, name: product.name, price: product.price,
      image: product.image, color: product.colors[0].name, size: "S", quantity: 1 });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <div
      onClick={() => navigate("detail", { productId: product.id })}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        cursor: "pointer", borderRadius: 12, overflow: "hidden",
        background: "#fff",
        boxShadow: hovered ? "0 12px 40px rgba(0,0,0,0.10)" : "0 2px 12px rgba(0,0,0,0.05)",
        transition: "box-shadow 0.35s ease, transform 0.35s ease",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
        position: "relative"
      }}>
      
      {/* Image */}
      <div className="img-3-4" style={{ position: "relative" }}>
        <img src={product.image} alt={product.name} style={{
          width: "100%", height: "100%", objectFit: "cover",
          transition: "transform 0.65s ease",
          transform: hovered ? "scale(1.07)" : "scale(1)"
        }} />

        {/* Badge */}
        {product.badge &&
        <span style={{
          position: "absolute", top: 12, left: 12,
          background: product.badge === "SALE" ? "#C5A468" : "#1A1008",
          color: "#fff", fontFamily: "Jost", fontSize: 10, fontWeight: 600,
          letterSpacing: "0.12em", padding: "4px 10px", borderRadius: 4
        }}>{product.badge}</span>
        }

        {/* Wishlist */}
        <button
          onClick={(e) => {e.stopPropagation();setWished((w) => !w);}}
          style={{
            position: "absolute", top: 10, right: 10,
            background: "rgba(255,255,255,0.9)", border: "none",
            borderRadius: "50%", width: 34, height: 34,
            display: "flex", alignItems: "center", justifyContent: "center",
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.25s, transform 0.25s",
            transform: wished ? "scale(1.1)" : "scale(1)"
          }}>
          
          <IconHeart size={16} filled={wished} />
        </button>

        {/* Add to bag overlay */}
        <button
          onClick={handleAdd}
          style={{
            position: "absolute", bottom: 0, left: 0, right: 0,
            background: added ? "#2D5A1B" : "rgba(26,16,8,0.88)",
            color: "#FAF9F7", border: "none",
            padding: "14px 16px",
            fontFamily: "Jost", fontSize: 11, fontWeight: 600, letterSpacing: "0.14em",
            transform: hovered ? "translateY(0)" : "translateY(100%)",
            transition: "transform 0.3s ease, background 0.25s",
            cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8
          }}>
          
          {added ? <><IconCheck size={14} /> ADDED TO BAG</> : "ADD TO BAG"}
        </button>
      </div>

      {/* Info */}
      <div style={{ padding: "14px 16px 18px" }}>
        <p style={{ fontFamily: "Jost", fontSize: 11, color: "#B8A99A", letterSpacing: "0.08em", marginBottom: 4 }}>
          {product.category.toUpperCase()}
        </p>
        <h3 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 18, fontWeight: 500, color: "#1A1008", lineHeight: 1.25, marginBottom: 6 }}>
          {product.name}
        </h3>
        <StarRating rating={product.rating} size={12} />
        <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontFamily: "Jost", fontSize: 15, fontWeight: 500, color: "#1A1008" }}>${product.price}</span>
          {product.originalPrice && <>
            <span style={{ fontFamily: "Jost", fontSize: 13, color: "#B8A99A", textDecoration: "line-through" }}>${product.originalPrice}</span>
            <span style={{ fontFamily: "Jost", fontSize: 11, color: "#C5A468", fontWeight: 600 }}>−{product.discount}%</span>
          </>}
        </div>
        <div style={{ display: "flex", gap: 5, marginTop: 8 }}>
          {product.colors.map((c) =>
          <div key={c.name} title={c.name} style={{
            width: 13, height: 13, borderRadius: "50%",
            background: c.hex, border: "1.5px solid #E8E0D5"
          }} />
          )}
        </div>
      </div>
    </div>);

}

/* ─── Navbar ────────────────────────────────────────────────────── */
function Navbar({ transparent = false }) {
  const { cartCount } = useCart();
  const { navigate } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    function onScroll() {setScrolled(window.scrollY > 50);}
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isLight = transparent && !scrolled;

  const navLinks = [
  { label: "NEW IN", filter: "new" },
  { label: "DRESSES", filter: "all" },
  { label: "COLLECTIONS", filter: "collection" },
  { label: "SALE", filter: "sale" }];


  const iconColor = isLight ? "#FAF9F7" : "#1A1008";

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 900,
        height: 68,
        background: scrolled ? "rgba(250,249,247,0.96)" : transparent ? "transparent" : "#FAF9F7",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid #EDE8E0" : "1px solid transparent",
        transition: "background 0.35s, border-color 0.35s, backdrop-filter 0.35s",
        display: "flex", alignItems: "center", padding: "0 40px"
      }}>
        {/* Left — nav links */}
        <div className="hide-mobile" style={{ flex: 1, display: "flex", gap: 28 }}>
          {navLinks.map((l) =>
          <NavLink key={l.label} label={l.label} color={iconColor}
          onClick={() => navigate("listing", { listFilter: l.filter })} />
          )}
        </div>

        {/* Center — logo */}
        <div style={{ flex: 1, textAlign: "center" }}>
          <button onClick={() => navigate("home")} style={{
            background: "none", border: "none", cursor: "pointer",
            fontSize: 26, fontWeight: 600,
            letterSpacing: "0.28em", color: iconColor,
            transition: "color 0.35s", fontFamily: "\"Times New Roman\""
          }}>KANKA</button>
        </div>

        {/* Right — icons */}
        <div style={{ flex: 1, display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 18 }}>
          <button onClick={() => setSearchOpen((s) => !s)} style={{ background: "none", border: "none", color: iconColor, padding: 4, transition: "color 0.35s", lineHeight: 0 }}>
            <IconSearch />
          </button>
          <button className="hide-mobile" onClick={() => navigate(window.auth?.current ? "account" : "login")} style={{ background: "none", border: "none", color: iconColor, padding: 4, transition: "color 0.35s", lineHeight: 0 }}>
            <IconUser />
          </button>
          <button onClick={() => navigate("cart")} style={{ background: "none", border: "none", color: iconColor, padding: 4, position: "relative", transition: "color 0.35s", lineHeight: 0 }}>
            <IconBag />
            {cartCount > 0 &&
            <span style={{
              position: "absolute", top: -7, right: -7,
              background: "#C5A468", color: "#fff",
              borderRadius: "50%", width: 18, height: 18,
              fontSize: 10, fontFamily: "Jost", fontWeight: 700,
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>{cartCount}</span>
            }
          </button>
          <button className="hide-desktop" onClick={() => setMobileOpen(true)} style={{ background: "none", border: "none", color: iconColor, padding: 4, transition: "color 0.35s", lineHeight: 0, display: "none" }}>
            <IconMenu />
          </button>
        </div>
      </nav>

      {/* Search bar */}
      {searchOpen &&
      <div style={{
        position: "fixed", top: 68, left: 0, right: 0, zIndex: 850,
        background: "#FAF9F7", borderBottom: "1px solid #E8E0D5",
        padding: "18px 40px",
        animation: "slideDown 0.2s ease"
      }}>
          <div style={{ maxWidth: 560, margin: "0 auto", display: "flex", alignItems: "center", gap: 12 }}>
            <IconSearch color="#B8A99A" />
            <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && query.trim()) {
                navigate("listing", { listFilter: "all", searchQuery: query.trim() });
                setSearchOpen(false);setQuery("");
              }
              if (e.key === "Escape") setSearchOpen(false);
            }}
            placeholder="Search dresses, styles, fabrics…"
            style={{
              flex: 1, border: "none", background: "transparent", outline: "none",
              fontFamily: "Jost", fontSize: 16, color: "#1A1008"
            }} />
          
            <button onClick={() => setSearchOpen(false)} style={{ background: "none", border: "none", color: "#B8A99A", lineHeight: 0 }}>
              <IconX />
            </button>
          </div>
        </div>
      }

      {/* Mobile menu */}
      {mobileOpen &&
      <div style={{
        position: "fixed", inset: 0, zIndex: 1000,
        background: "#FAF9F7",
        display: "flex", flexDirection: "column",
        padding: "24px 28px",
        animation: "fadeIn 0.25s ease"
      }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 48 }}>
            <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 22, fontWeight: 600, letterSpacing: "0.22em" }}>KANKA</span>
            <button onClick={() => setMobileOpen(false)} style={{ background: "none", border: "none", lineHeight: 0 }}>
              <IconX size={22} />
            </button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            {navLinks.map((l) =>
          <button key={l.label} onClick={() => {navigate("listing", { listFilter: l.filter });setMobileOpen(false);}}
          style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left",
            fontFamily: "Cormorant Garamond, serif", fontSize: 36, fontWeight: 400,
            color: "#1A1008", letterSpacing: "0.04em" }}>
                {l.label[0] + l.label.slice(1).toLowerCase()}
              </button>
          )}
          </div>
          <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 16, paddingBottom: 32 }}>
            {["About", "Contact"].map((l) =>
          <button key={l} onClick={() => {navigate(l.toLowerCase());setMobileOpen(false);}}
          style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left",
            fontFamily: "Jost", fontSize: 13, fontWeight: 500, letterSpacing: "0.1em", color: "#8C7B6E" }}>
                {l.toUpperCase()}
              </button>
          )}
          </div>
        </div>
      }
    </>);

}

function NavLink({ label, color, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <button onClick={onClick}
    onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
    style={{
      background: "none", border: "none", cursor: "pointer",
      fontFamily: "Jost", fontSize: 11, fontWeight: 500, letterSpacing: "0.13em",
      color, padding: "4px 0",
      borderBottom: hov ? `1px solid ${color}` : "1px solid transparent",
      transition: "color 0.3s, border-color 0.2s"
    }}>
      {label}</button>);

}

/* ─── Footer ────────────────────────────────────────────────────── */
function Footer() {
  const { navigate } = useApp();
  const [email, setEmail] = useState("");
  const [signed, setSigned] = useState(false);

  const cols = [
  { title: "SHOP", links: ["New Arrivals", "Mini Dresses", "Midi Dresses", "Maxi Dresses", "Sale"] },
  { title: "HELP", links: ["Size Guide", "Shipping", "Returns", "Care Guide", "FAQ"] },
  { title: "COMPANY", links: ["About", "Sustainability", "Careers", "Press", "Contact"] }];


  return (
    <footer style={{ background: "#1A1008", color: "#B8A99A" }}>
      {/* Newsletter strip */}
      <div style={{ borderBottom: "1px solid rgba(255,255,255,0.08)", padding: "48px 40px" }}>
        <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 32, flexWrap: "wrap" }}>
          <div>
            <h3 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 28, fontWeight: 500, color: "#FAF9F7", marginBottom: 6 }}>
              Join the inner circle
            </h3>
            <p style={{ fontFamily: "Jost", fontSize: 13, lineHeight: 1.6 }}>
              First access to new collections, private sales & editorial content.
            </p>
          </div>
          {signed ?
          <div style={{ fontFamily: "Jost", fontSize: 13, color: "#C5A468", display: "flex", alignItems: "center", gap: 8 }}>
              <IconCheck /> Thank you for subscribing
            </div> :

          <form onSubmit={(e) => {e.preventDefault();if (email) setSigned(true);}}
          style={{ display: "flex", gap: 0, flex: "0 0 auto" }}>
              <input
              type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              style={{
                fontFamily: "Jost", fontSize: 13, padding: "12px 20px",
                border: "1px solid rgba(255,255,255,0.15)", background: "rgba(255,255,255,0.05)",
                color: "#FAF9F7", outline: "none", width: 260,
                borderRadius: "6px 0 0 6px"
              }} />
            
              <button type="submit" style={{
              background: "#C5A468", color: "#fff", border: "none",
              fontFamily: "Jost", fontSize: 11, fontWeight: 600, letterSpacing: "0.12em",
              padding: "12px 20px", cursor: "pointer",
              borderRadius: "0 6px 6px 0"
            }}>SUBSCRIBE</button>
            </form>
          }
        </div>
      </div>

      {/* Main footer */}
      <div style={{ padding: "56px 40px 32px" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
            <div>
              <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 30, fontWeight: 600, letterSpacing: "0.25em", color: "#FAF9F7", marginBottom: 16 }}>KANKA</h2>
              <p style={{ fontFamily: "Jost", fontSize: 13, lineHeight: 1.75, maxWidth: 260, marginBottom: 24 }}>
                Luxury women's fashion crafted with intention. Every piece tells a story of artisanship, sustainability, and timeless elegance.
              </p>
              <div style={{ display: "flex", gap: 10 }}>
                {[<IconInstagram />, "FB", "PT"].map((s, i) =>
                <button key={i} style={{
                  background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)",
                  color: "#FAF9F7", width: 36, height: 36, borderRadius: "50%", cursor: "pointer",
                  fontFamily: "Jost", fontSize: 10, fontWeight: 600, letterSpacing: "0.05em",
                  display: "flex", alignItems: "center", justifyContent: "center"
                }}>{s}</button>
                )}
              </div>
            </div>
            {cols.map((col) =>
            <div key={col.title}>
                <h4 style={{ fontFamily: "Jost", fontSize: 10, fontWeight: 600, letterSpacing: "0.18em", color: "#FAF9F7", marginBottom: 20 }}>{col.title}</h4>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {col.links.map((l) =>
                <FooterLink key={l} label={l} onClick={() => {
                  if (l === "About") navigate("about");else
                  if (l === "Contact") navigate("contact");else
                  navigate("listing", { listFilter: "all" });
                }} />
                )}
                </div>
              </div>
            )}
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 24,
            display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <p style={{ fontFamily: "Jost", fontSize: 12, margin: 0 }}>© 2026 Kanka. All rights reserved.</p>
            <div style={{ display: "flex", gap: 24 }}>
              {["Privacy Policy", "Terms", "Cookie Policy"].map((l) =>
              <button key={l} style={{ background: "none", border: "none", fontFamily: "Jost", fontSize: 12, color: "#6B5744", cursor: "pointer" }}>{l}</button>
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>);

}

function FooterLink({ label, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
    style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left",
      fontFamily: "Jost", fontSize: 13, color: hov ? "#FAF9F7" : "#B8A99A",
      padding: 0, transition: "color 0.2s" }}>
      {label}
    </button>);

}

/* ─── Section Header ────────────────────────────────────────────── */
function SectionHeader({ label, title, subtitle, center = true }) {
  return (
    <div style={{ textAlign: center ? "center" : "left", marginBottom: 48 }}>
      {label && <p style={{ fontFamily: "Jost", fontSize: 11, fontWeight: 600, letterSpacing: "0.18em", color: "#C5A468", marginBottom: 12 }}>{label}</p>}
      <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(32px,4vw,52px)", fontWeight: 500, color: "#1A1008", lineHeight: 1.1, marginBottom: subtitle ? 14 : 0 }}>{title}</h2>
      {subtitle && <p style={{ fontFamily: "Jost", fontSize: 15, color: "#8C7B6E", lineHeight: 1.65, maxWidth: 520, margin: center ? "0 auto" : "0" }}>{subtitle}</p>}
    </div>);

}

/* ─── Primary Button ────────────────────────────────────────────── */
function PrimaryBtn({ children, onClick, full = false, light = false, outline = false, style: extra = {} }) {
  const [hov, setHov] = useState(false);
  const base = {
    fontFamily: "Jost", fontSize: 12, fontWeight: 600, letterSpacing: "0.14em",
    padding: "14px 32px", border: "1.5px solid", cursor: "pointer",
    transition: "all 0.25s", display: "inline-flex", alignItems: "center", gap: 8,
    borderRadius: 6, width: full ? "100%" : "auto", justifyContent: full ? "center" : "flex-start"
  };
  if (outline) Object.assign(base, {
    background: hov ? "#1A1008" : "transparent",
    borderColor: "#1A1008", color: hov ? "#FAF9F7" : "#1A1008"
  });else
  if (light) Object.assign(base, {
    background: hov ? "#F2EDE7" : "#FAF9F7",
    borderColor: "transparent", color: "#1A1008"
  });else
  Object.assign(base, {
    background: hov ? "#2D1B0E" : "#1A1008",
    borderColor: hov ? "#2D1B0E" : "#1A1008", color: "#FAF9F7"
  });
  return (
    <button onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
    style={{ ...base, ...extra }}>
      {children}
    </button>);

}

/* ─── Exports ───────────────────────────────────────────────────── */
Object.assign(window, {
  CartContext, AppContext, useCart, useApp,
  Navbar, Footer, ProductCard, StarRating, SectionHeader, PrimaryBtn,
  IconSearch, IconUser, IconBag, IconMenu, IconX, IconChevronRight,
  IconChevronLeft, IconHeart, IconCheck, IconArrowRight, IconInstagram
});