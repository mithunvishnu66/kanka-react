// cart.jsx — Cart page
const { useState } = React;
const { Navbar, Footer, PrimaryBtn, SectionHeader, useApp, useCart,
        IconX, IconArrowRight } = window;

function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();
  const [hov, setHov] = useState(false);

  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        display:"flex", gap:20, padding:"24px 0",
        borderBottom:"1px solid #EDE8E0",
        background: hov ? "#FDFCFA" : "transparent",
        transition:"background 0.2s", borderRadius:4,
      }}>
      {/* Image */}
      <div style={{ width:100, height:130, borderRadius:8, overflow:"hidden", flexShrink:0, background:"#F2EDE7" }}>
        <img src={item.image} alt={item.name} style={{ width:"100%", height:"100%", objectFit:"cover" }} />
      </div>

      {/* Info */}
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div>
            <p style={{ fontFamily:"Jost", fontSize:11, color:"#B8A99A", letterSpacing:"0.08em", marginBottom:4 }}>KANKA</p>
            <h3 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:20, fontWeight:500, color:"#1A1008", marginBottom:6, lineHeight:1.2 }}>
              {item.name}
            </h3>
            <p style={{ fontFamily:"Jost", fontSize:12, color:"#8C7B6E", marginBottom:14 }}>
              {item.color}  ·  Size {item.size}
            </p>
          </div>
          <button onClick={() => removeFromCart(item.cartKey)} style={{
            background:"none", border:"none", cursor:"pointer", color:"#B8A99A",
            padding:4, lineHeight:0, transition:"color 0.2s",
          }}
            onMouseEnter={e=>e.currentTarget.style.color="#1A1008"}
            onMouseLeave={e=>e.currentTarget.style.color="#B8A99A"}>
            <IconX size={16}/>
          </button>
        </div>

        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          {/* Qty */}
          <div style={{ display:"flex", alignItems:"center", border:"1.5px solid #E8E0D5", borderRadius:6, overflow:"hidden" }}>
            <button onClick={() => { if(item.quantity <= 1) removeFromCart(item.cartKey); else updateQuantity(item.cartKey, item.quantity-1); }}
              style={{ width:34, height:34, background:"none", border:"none", cursor:"pointer", fontSize:16, color:"#6B5744", fontFamily:"Jost" }}>−</button>
            <span style={{ width:32, textAlign:"center", fontFamily:"Jost", fontSize:13, fontWeight:500 }}>{item.quantity}</span>
            <button onClick={() => updateQuantity(item.cartKey, item.quantity+1)}
              style={{ width:34, height:34, background:"none", border:"none", cursor:"pointer", fontSize:16, color:"#6B5744", fontFamily:"Jost" }}>+</button>
          </div>
          <span style={{ fontFamily:"Cormorant Garamond, serif", fontSize:20, fontWeight:500, color:"#1A1008" }}>
            ${(item.price * item.quantity).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}

function OrderSummary({ onCheckout }) {
  const { cart, cartTotal } = useCart();
  const shipping = cartTotal >= 200 ? 0 : 12;
  const tax      = cartTotal * 0.08;
  const total    = cartTotal + shipping + tax;

  const rows = [
    ["Subtotal",  `$${cartTotal.toFixed(2)}`],
    ["Shipping",  shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`],
    ["Tax (8%)",  `$${tax.toFixed(2)}`],
  ];

  return (
    <div style={{ background:"#F7F3EE", borderRadius:12, padding:"28px 24px", position:"sticky", top:88, width:320, flexShrink:0 }}>
      <h3 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:22, fontWeight:500, color:"#1A1008", marginBottom:20 }}>Order Summary</h3>
      {rows.map(([label, val]) => (
        <div key={label} style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
          <span style={{ fontFamily:"Jost", fontSize:13, color:"#8C7B6E" }}>{label}</span>
          <span style={{ fontFamily:"Jost", fontSize:13, color: label==="Shipping" && shipping===0 ? "#C5A468" : "#1A1008", fontWeight:500 }}>{val}</span>
        </div>
      ))}
      {cartTotal < 200 && (
        <p style={{ fontFamily:"Jost", fontSize:11, color:"#C5A468", marginBottom:12, background:"#FDF5E8", padding:"8px 12px", borderRadius:6 }}>
          Add ${(200-cartTotal).toFixed(0)} more for free shipping
        </p>
      )}
      <div style={{ borderTop:"1px solid #E8E0D5", paddingTop:16, marginTop:8, display:"flex", justifyContent:"space-between", marginBottom:24 }}>
        <span style={{ fontFamily:"Jost", fontSize:14, fontWeight:600, letterSpacing:"0.05em", color:"#1A1008" }}>TOTAL</span>
        <span style={{ fontFamily:"Cormorant Garamond, serif", fontSize:22, fontWeight:600, color:"#1A1008" }}>${total.toFixed(2)}</span>
      </div>

      {/* Promo code */}
      <PromoCode />

      <PrimaryBtn full onClick={onCheckout}>
        PROCEED TO CHECKOUT <IconArrowRight size={15}/>
      </PrimaryBtn>
      <p style={{ fontFamily:"Jost", fontSize:11, color:"#B8A99A", textAlign:"center", marginTop:12 }}>
        🔒 Secure SSL encrypted checkout
      </p>
    </div>
  );
}

function PromoCode() {
  const [code,    setCode]    = useState("");
  const [applied, setApplied] = useState(false);
  const [err,     setErr]     = useState(false);
  function apply() {
    if (code.toLowerCase() === "kanka10") { setApplied(true); setErr(false); }
    else setErr(true);
  }
  return (
    <div style={{ marginBottom:20 }}>
      {applied ? (
        <p style={{ fontFamily:"Jost", fontSize:12, color:"#2D5A1B", background:"#EEF7EC", padding:"8px 12px", borderRadius:6 }}>
          ✓ Code KANKA10 applied — 10% off!
        </p>
      ) : (
        <div style={{ display:"flex", gap:0 }}>
          <input value={code} onChange={e=>setCode(e.target.value)}
            placeholder="Promo code"
            style={{
              flex:1, fontFamily:"Jost", fontSize:12, padding:"10px 14px",
              border:`1.5px solid ${err?"#E8C4B8":"#E8E0D5"}`, borderRight:"none",
              background:"#fff", outline:"none", borderRadius:"6px 0 0 6px",
              color:"#1A1008",
            }}
          />
          <button onClick={apply} style={{
            background:"#1A1008", color:"#FAF9F7", border:"none",
            fontFamily:"Jost", fontSize:11, fontWeight:600, letterSpacing:"0.1em",
            padding:"10px 14px", cursor:"pointer", borderRadius:"0 6px 6px 0",
          }}>APPLY</button>
        </div>
      )}
      {err && <p style={{ fontFamily:"Jost", fontSize:11, color:"#C0392B", marginTop:6 }}>Invalid promo code. Try KANKA10.</p>}
    </div>
  );
}

function CartPage() {
  const { cart } = useCart();
  const { navigate } = useApp();

  return (
    <div className="page-enter">
      <Navbar />
      <div style={{ paddingTop:68, minHeight:"70vh" }}>
        <div className="container section-sm">
          <SectionHeader label="YOUR SELECTION" title="Shopping Bag" center={false} />

          {cart.length === 0 ? (
            <div style={{ textAlign:"center", padding:"80px 0" }}>
              <div style={{ fontSize:48, marginBottom:16 }}>🛍</div>
              <h2 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:32, fontWeight:400, color:"#1A1008", marginBottom:12 }}>Your bag is empty</h2>
              <p style={{ fontFamily:"Jost", fontSize:14, color:"#8C7B6E", marginBottom:32 }}>Discover our new collection and find your perfect piece.</p>
              <PrimaryBtn onClick={() => navigate("listing", { listFilter:"all" })}>
                SHOP NOW <IconArrowRight size={16}/>
              </PrimaryBtn>
            </div>
          ) : (
            <div style={{ display:"flex", gap:40, alignItems:"flex-start", flexWrap:"wrap" }}>
              {/* Items */}
              <div style={{ flex:1, minWidth:300 }}>
                <div style={{ display:"flex", justifyContent:"space-between", borderBottom:"2px solid #1A1008", paddingBottom:12, marginBottom:4 }}>
                  <span style={{ fontFamily:"Jost", fontSize:11, fontWeight:600, letterSpacing:"0.13em", color:"#1A1008" }}>PRODUCT</span>
                  <span style={{ fontFamily:"Jost", fontSize:11, fontWeight:600, letterSpacing:"0.13em", color:"#1A1008" }}>TOTAL</span>
                </div>
                {cart.map(item => <CartItem key={item.cartKey} item={item} />)}

                <button onClick={() => navigate("listing",{listFilter:"all"})} style={{
                  marginTop:20, background:"none", border:"none", cursor:"pointer",
                  fontFamily:"Jost", fontSize:12, color:"#8C7B6E", letterSpacing:"0.08em",
                  textDecoration:"underline", textUnderlineOffset:3,
                }}>← Continue Shopping</button>
              </div>

              {/* Summary */}
              <OrderSummary onCheckout={() => navigate("checkout")} />
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

Object.assign(window, { CartPage });
