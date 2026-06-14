// detail.jsx — Product detail page: image gallery, selectors, related products
const { useState, useEffect } = React;
const { Navbar, Footer, ProductCard, StarRating, SectionHeader, PrimaryBtn,
        useApp, useCart, IconChevronLeft, IconChevronRight, IconHeart, IconCheck, IconArrowRight } = window;

/* ─── Image Gallery ─────────────────────────────────────────────── */
function ImageGallery({ images }) {
  const [active, setActive] = useState(0);
  const [zoom,   setZoom]   = useState(false);

  return (
    <div style={{ flex:"0 0 auto", width:"min(520px,50%)", position:"sticky", top:88 }}>
      {/* Main image */}
      <div className="img-3-4" style={{ borderRadius:14, overflow:"hidden", cursor:"zoom-in", position:"relative", background:"#F2EDE7" }}
        onClick={() => setZoom(true)}>
        <img src={images[active]} alt="" style={{ width:"100%", height:"100%", objectFit:"cover", transition:"transform 0.5s ease" }} />
        {/* Nav arrows */}
        {images.length > 1 && (
          <>
            <button onClick={e => { e.stopPropagation(); setActive(a => (a-1+images.length)%images.length); }}
              style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)",
                background:"rgba(250,249,247,0.85)", border:"none", borderRadius:"50%",
                width:36, height:36, display:"flex", alignItems:"center", justifyContent:"center",
                cursor:"pointer", backdropFilter:"blur(4px)" }}>
              <IconChevronLeft />
            </button>
            <button onClick={e => { e.stopPropagation(); setActive(a => (a+1)%images.length); }}
              style={{ position:"absolute", right:12, top:"50%", transform:"translateY(-50%)",
                background:"rgba(250,249,247,0.85)", border:"none", borderRadius:"50%",
                width:36, height:36, display:"flex", alignItems:"center", justifyContent:"center",
                cursor:"pointer", backdropFilter:"blur(4px)" }}>
              <IconChevronRight />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div style={{ display:"flex", gap:10, marginTop:12 }}>
          {images.map((img, i) => (
            <button key={i} onClick={() => setActive(i)} style={{
              flex:1, aspectRatio:"3/4", overflow:"hidden", borderRadius:8, padding:0, border:"none",
              outline: i===active ? "2px solid #1A1008" : "2px solid transparent",
              outlineOffset:2, cursor:"pointer", transition:"outline-color 0.2s",
            }}>
              <img src={img} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
            </button>
          ))}
        </div>
      )}

      {/* Zoom lightbox */}
      {zoom && (
        <div style={{ position:"fixed", inset:0, zIndex:2000, background:"rgba(0,0,0,0.9)",
          display:"flex", alignItems:"center", justifyContent:"center", cursor:"zoom-out",
          animation:"fadeIn 0.2s ease" }}
          onClick={() => setZoom(false)}>
          <img src={images[active]} alt="" style={{ maxWidth:"90vw", maxHeight:"90vh", objectFit:"contain" }} />
        </div>
      )}
    </div>
  );
}

/* ─── Accordion ─────────────────────────────────────────────────── */
function Accordion({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom:"1px solid #EDE8E0" }}>
      <button onClick={() => setOpen(o => !o)} style={{
        width:"100%", background:"none", border:"none", cursor:"pointer",
        display:"flex", justifyContent:"space-between", alignItems:"center",
        padding:"16px 0", fontFamily:"Jost", fontSize:12, fontWeight:600,
        letterSpacing:"0.1em", color:"#1A1008",
      }}>
        {title}
        <span style={{ fontSize:18, fontWeight:300, transform: open ? "rotate(45deg)" : "rotate(0)", transition:"transform 0.25s" }}>+</span>
      </button>
      {open && (
        <div style={{ paddingBottom:16, animation:"fadeIn 0.2s ease" }}>
          {children}
        </div>
      )}
    </div>
  );
}

/* ─── Product Info ──────────────────────────────────────────────── */
function ProductInfo({ product }) {
  const { addToCart } = useCart();
  const { navigate }  = useApp();

  const [selColor, setSelColor] = useState(product.colors[0].name);
  const [selSize,  setSelSize]  = useState(null);
  const [qty,      setQty]      = useState(1);
  const [wished,   setWished]   = useState(false);
  const [added,    setAdded]    = useState(false);
  const [sizeErr,  setSizeErr]  = useState(false);

  function handleAdd() {
    if (!selSize) { setSizeErr(true); return; }
    setSizeErr(false);
    addToCart({ id:product.id, name:product.name, price:product.price,
      image:product.images[0], color:selColor, size:selSize, quantity:qty });
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  }

  function handleBuyNow() {
    if (!selSize) { setSizeErr(true); return; }
    addToCart({ id:product.id, name:product.name, price:product.price,
      image:product.images[0], color:selColor, size:selSize, quantity:qty });
    navigate("checkout");
  }

  const savings = product.originalPrice ? product.originalPrice - product.price : 0;

  return (
    <div style={{ flex:1, minWidth:0 }}>
      {/* Breadcrumb */}
      <p style={{ fontFamily:"Jost", fontSize:11, color:"#B8A99A", letterSpacing:"0.08em", marginBottom:16 }}>
        Dresses  /  {product.category.charAt(0).toUpperCase()+product.category.slice(1)}  /  {product.name}
      </p>

      {/* Name */}
      <h1 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:"clamp(28px,3.5vw,44px)", fontWeight:500, color:"#1A1008", lineHeight:1.1, marginBottom:12 }}>
        {product.name}
      </h1>

      {/* Rating */}
      <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:18 }}>
        <StarRating rating={product.rating} size={15} />
        <span style={{ fontFamily:"Jost", fontSize:12, color:"#8C7B6E" }}>
          {product.rating} ({product.reviewCount} reviews)
        </span>
      </div>

      {/* Price */}
      <div style={{ display:"flex", alignItems:"baseline", gap:12, marginBottom:24 }}>
        <span style={{ fontFamily:"Cormorant Garamond, serif", fontSize:32, fontWeight:500, color:"#1A1008" }}>${product.price}</span>
        {product.originalPrice && (
          <>
            <span style={{ fontFamily:"Jost", fontSize:16, color:"#B8A99A", textDecoration:"line-through" }}>${product.originalPrice}</span>
            <span style={{ fontFamily:"Jost", fontSize:12, fontWeight:600, color:"#C5A468", background:"#FDF5E8", padding:"3px 10px", borderRadius:4 }}>
              SAVE ${savings}
            </span>
          </>
        )}
      </div>

      <p style={{ fontFamily:"Jost", fontSize:14, lineHeight:1.75, color:"#5C4033", marginBottom:28, borderTop:"1px solid #EDE8E0", paddingTop:20 }}>
        {product.description}
      </p>

      {/* Color selector */}
      <div style={{ marginBottom:22 }}>
        <p style={{ fontFamily:"Jost", fontSize:11, fontWeight:600, letterSpacing:"0.12em", color:"#1A1008", marginBottom:12 }}>
          COLOR — <span style={{ fontWeight:400, color:"#6B5744" }}>{selColor}</span>
        </p>
        <div style={{ display:"flex", gap:10 }}>
          {product.colors.map(c => (
            <button key={c.name} title={c.name} onClick={() => setSelColor(c.name)} style={{
              width:28, height:28, borderRadius:"50%",
              background:c.hex,
              border:`2px solid ${selColor===c.name ? "#1A1008" : "transparent"}`,
              outline: selColor===c.name ? "1.5px solid #1A1008" : "1.5px solid #E8E0D5",
              outlineOffset:3, cursor:"pointer", transition:"all 0.2s",
            }} />
          ))}
        </div>
      </div>

      {/* Size selector */}
      <div style={{ marginBottom:28 }}>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
          <p style={{ fontFamily:"Jost", fontSize:11, fontWeight:600, letterSpacing:"0.12em", color: sizeErr ? "#C0392B" : "#1A1008" }}>
            SIZE {sizeErr && "— Please select a size"}
          </p>
          <button style={{ background:"none", border:"none", cursor:"pointer",
            fontFamily:"Jost", fontSize:11, color:"#C5A468", letterSpacing:"0.08em", textDecoration:"underline" }}>
            SIZE GUIDE
          </button>
        </div>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
          {product.sizes.map(sz => (
            <button key={sz} onClick={() => { setSelSize(sz); setSizeErr(false); }} style={{
              minWidth:54, height:42, padding:"0 12px",
              border:`1.5px solid ${selSize===sz ? "#1A1008" : sizeErr ? "#E8C4B8" : "#E8E0D5"}`,
              background: selSize===sz ? "#1A1008" : "transparent",
              color: selSize===sz ? "#FAF9F7" : "#6B5744",
              fontFamily:"Jost", fontSize:12, fontWeight:500, cursor:"pointer",
              borderRadius:6, transition:"all 0.2s",
            }}>{sz}</button>
          ))}
        </div>
      </div>

      {/* Quantity + Add */}
      <div style={{ display:"flex", gap:12, marginBottom:14, flexWrap:"wrap" }}>
        {/* Qty */}
        <div style={{ display:"flex", alignItems:"center", border:"1.5px solid #E8E0D5", borderRadius:6, overflow:"hidden" }}>
          <button onClick={() => setQty(q => Math.max(1,q-1))} style={{
            width:42, height:50, background:"none", border:"none",
            cursor:"pointer", fontSize:18, color:"#6B5744", fontFamily:"Jost",
          }}>−</button>
          <span style={{ width:40, textAlign:"center", fontFamily:"Jost", fontSize:14, fontWeight:500 }}>{qty}</span>
          <button onClick={() => setQty(q => Math.min(10,q+1))} style={{
            width:42, height:50, background:"none", border:"none",
            cursor:"pointer", fontSize:18, color:"#6B5744", fontFamily:"Jost",
          }}>+</button>
        </div>

        {/* Add to bag */}
        <button onClick={handleAdd} style={{
          flex:1, minWidth:180, height:50,
          background: added ? "#2D5A1B" : "#1A1008",
          color:"#FAF9F7", border:"none",
          fontFamily:"Jost", fontSize:12, fontWeight:600, letterSpacing:"0.14em",
          borderRadius:6, cursor:"pointer", transition:"background 0.25s",
          display:"flex", alignItems:"center", justifyContent:"center", gap:8,
        }}>
          {added ? <><IconCheck size={15}/> ADDED TO BAG</> : "ADD TO BAG"}
        </button>

        {/* Wishlist */}
        <button onClick={() => setWished(w => !w)} style={{
          width:50, height:50, border:`1.5px solid ${wished?"#C5A468":"#E8E0D5"}`,
          background: wished ? "#FDF5E8" : "transparent",
          borderRadius:6, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center",
          transition:"all 0.2s",
        }}>
          <IconHeart size={18} filled={wished} />
        </button>
      </div>

      {/* Buy now */}
      <button onClick={handleBuyNow} style={{
        width:"100%", height:48,
        background:"transparent", border:"1.5px solid #1A1008",
        color:"#1A1008", fontFamily:"Jost", fontSize:12, fontWeight:600,
        letterSpacing:"0.14em", borderRadius:6, cursor:"pointer",
        marginBottom:24, transition:"all 0.2s",
      }}>BUY NOW</button>

      {/* Trust badges */}
      <div style={{ display:"flex", gap:24, marginBottom:28, flexWrap:"wrap" }}>
        {[["↩","Free 30-day returns"],["🔒","Secure checkout"],["✈","Free shipping $200+"]].map(([icon,label],i) => (
          <div key={i} style={{ display:"flex", alignItems:"center", gap:6 }}>
            <span style={{ fontSize:14 }}>{icon}</span>
            <span style={{ fontFamily:"Jost", fontSize:11, color:"#8C7B6E" }}>{label}</span>
          </div>
        ))}
      </div>

      {/* Accordions */}
      <Accordion title="PRODUCT DETAILS">
        <ul style={{ paddingLeft:0, listStyle:"none" }}>
          {product.details.map((d,i) => (
            <li key={i} style={{ fontFamily:"Jost", fontSize:13, color:"#6B5744", padding:"4px 0", display:"flex", gap:10 }}>
              <span style={{ color:"#C5A468" }}>·</span>{d}
            </li>
          ))}
        </ul>
      </Accordion>
      <Accordion title="SHIPPING & RETURNS">
        <p style={{ fontFamily:"Jost", fontSize:13, color:"#6B5744", lineHeight:1.7 }}>
          Standard shipping (3–5 days) is complimentary on orders over $200. Express shipping (1–2 days) available at checkout.
          Returns are accepted within 30 days of delivery. Items must be unworn with tags attached.
        </p>
      </Accordion>
      <Accordion title="CARE GUIDE">
        <p style={{ fontFamily:"Jost", fontSize:13, color:"#6B5744", lineHeight:1.7 }}>
          To preserve the beauty of your piece, follow the care instructions on the label. Most of our garments benefit from gentle hand washing or dry cleaning. Store in a cool, dry place away from direct sunlight.
        </p>
      </Accordion>
    </div>
  );
}

/* ─── Related Products ──────────────────────────────────────────── */
function RelatedProducts({ currentId }) {
  const related = window.PRODUCTS.filter(p => p.id !== currentId).slice(0, 4);
  return (
    <section className="section" style={{ background:"#F7F3EE" }}>
      <div className="container">
        <SectionHeader label="YOU MAY ALSO LIKE" title="Complete the Look" center={false} />
        <div className="grid-4">
          {related.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  );
}

/* ─── DetailPage ────────────────────────────────────────────────── */
function DetailPage() {
  const { route } = useApp();
  const product = window.PRODUCTS.find(p => p.id === route.productId) || window.PRODUCTS[0];

  useEffect(() => { window.scrollTo(0,0); }, [route.productId]);

  return (
    <div className="page-enter">
      <Navbar />
      <div style={{ paddingTop:68 }}>
        <div className="container" style={{ padding:"48px 40px 80px" }}>
          <div style={{ display:"flex", gap:48, flexWrap:"wrap", alignItems:"flex-start" }}>
            <ImageGallery images={product.images} />
            <ProductInfo product={product} />
          </div>
        </div>
        <RelatedProducts currentId={product.id} />
      </div>
      <Footer />
    </div>
  );
}

Object.assign(window, { DetailPage });
