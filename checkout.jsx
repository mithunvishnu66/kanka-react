// checkout.jsx — Multi-step checkout + confirmation
const { useState } = React;
const { Navbar, PrimaryBtn, useApp, useCart, IconCheck, IconArrowRight } = window;

/* ─── Progress Bar ──────────────────────────────────────────────── */
function ProgressBar({ step }) {
  const steps = ["Information", "Shipping", "Payment"];
  return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:0, marginBottom:40 }}>
      {steps.map((s, i) => (
        <div key={s} style={{ display:"flex", alignItems:"center" }}>
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6 }}>
            <div style={{
              width:30, height:30, borderRadius:"50%",
              background: i < step ? "#C5A468" : i === step ? "#1A1008" : "#EDE8E0",
              color: i <= step ? "#fff" : "#B8A99A",
              display:"flex", alignItems:"center", justifyContent:"center",
              fontFamily:"Jost", fontSize:12, fontWeight:600,
              transition:"all 0.3s",
            }}>
              {i < step ? <IconCheck size={14}/> : i+1}
            </div>
            <span style={{ fontFamily:"Jost", fontSize:10, fontWeight: i===step?600:400,
              letterSpacing:"0.1em", color: i===step?"#1A1008":"#B8A99A", whiteSpace:"nowrap" }}>
              {s.toUpperCase()}
            </span>
          </div>
          {i < steps.length-1 && (
            <div style={{ width:80, height:1, background: i < step ? "#C5A468" : "#EDE8E0", margin:"0 8px", marginBottom:22, transition:"background 0.3s" }} />
          )}
        </div>
      ))}
    </div>
  );
}

/* ─── Field ─────────────────────────────────────────────────────── */
function Field({ label, type="text", value, onChange, placeholder="", half=false, required=false, pattern, inputMode }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ flex: half ? "0 0 calc(50% - 8px)" : "0 0 100%" }}>
      <label style={{ fontFamily:"Jost", fontSize:11, fontWeight:600, letterSpacing:"0.1em", color:"#6B5744", display:"block", marginBottom:6 }}>
        {label.toUpperCase()}{required && " *"}
      </label>
      <input
        type={type} value={value} onChange={e => onChange(e.target.value)}
        placeholder={placeholder} inputMode={inputMode}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{
          width:"100%", fontFamily:"Jost", fontSize:14, color:"#1A1008",
          border:`1.5px solid ${focused ? "#1A1008" : "#E8E0D5"}`,
          background:"#fff", outline:"none", padding:"12px 14px", borderRadius:8,
          transition:"border-color 0.2s",
        }}
      />
    </div>
  );
}

/* ─── Step 1: Information ───────────────────────────────────────── */
function StepInfo({ data, setData, onNext }) {
  return (
    <div>
      <h2 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:26, fontWeight:500, color:"#1A1008", marginBottom:24 }}>Contact Information</h2>
      <div style={{ display:"flex", flexWrap:"wrap", gap:16, marginBottom:32 }}>
        <Field label="Email" type="email" half value={data.email} onChange={v=>setData(d=>({...d,email:v}))} placeholder="hello@example.com" required />
        <Field label="Phone" type="tel" half value={data.phone} onChange={v=>setData(d=>({...d,phone:v}))} placeholder="+1 (555) 000-0000" inputMode="tel" />
      </div>

      <h2 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:26, fontWeight:500, color:"#1A1008", marginBottom:24 }}>Shipping Address</h2>
      <div style={{ display:"flex", flexWrap:"wrap", gap:16 }}>
        <Field label="First Name" half value={data.firstName} onChange={v=>setData(d=>({...d,firstName:v}))} required />
        <Field label="Last Name" half value={data.lastName} onChange={v=>setData(d=>({...d,lastName:v}))} required />
        <Field label="Address" value={data.address} onChange={v=>setData(d=>({...d,address:v}))} placeholder="123 Fashion Avenue" required />
        <Field label="Apartment / Suite" value={data.apt} onChange={v=>setData(d=>({...d,apt:v}))} placeholder="Apt, suite, unit (optional)" />
        <Field label="City" half value={data.city} onChange={v=>setData(d=>({...d,city:v}))} required />
        <Field label="ZIP / Postal Code" half value={data.zip} onChange={v=>setData(d=>({...d,zip:v}))} inputMode="numeric" required />
        <div style={{ flex:"0 0 100%" }}>
          <label style={{ fontFamily:"Jost", fontSize:11, fontWeight:600, letterSpacing:"0.1em", color:"#6B5744", display:"block", marginBottom:6 }}>COUNTRY *</label>
          <select value={data.country} onChange={e=>setData(d=>({...d,country:e.target.value}))}
            style={{ width:"100%", fontFamily:"Jost", fontSize:14, color:"#1A1008", border:"1.5px solid #E8E0D5", background:"#fff", outline:"none", padding:"12px 14px", borderRadius:8 }}>
            {["United States","United Kingdom","France","Italy","Germany","Australia","Canada","Japan","Other"].map(c => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div style={{ marginTop:32 }}>
        <PrimaryBtn full onClick={() => { if(data.email && data.firstName && data.address) onNext(); }}>
          CONTINUE TO SHIPPING <IconArrowRight size={15}/>
        </PrimaryBtn>
      </div>
    </div>
  );
}

/* ─── Step 2: Shipping ──────────────────────────────────────────── */
function StepShipping({ selected, setSelected, onNext, onBack }) {
  const opts = [
    { id:"standard", label:"Standard Shipping", sub:"3–5 business days", price: "Free",   note:"On orders over $200" },
    { id:"express",  label:"Express Shipping",  sub:"1–2 business days", price: "$18.00", note:"Tracked delivery" },
    { id:"next",     label:"Next Day Delivery", sub:"Tomorrow by 9pm",   price: "$32.00", note:"Order before 2pm" },
  ];
  return (
    <div>
      <h2 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:26, fontWeight:500, color:"#1A1008", marginBottom:24 }}>Shipping Method</h2>
      <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:32 }}>
        {opts.map(o => (
          <button key={o.id} onClick={() => setSelected(o.id)} style={{
            display:"flex", justifyContent:"space-between", alignItems:"center",
            padding:"18px 20px", borderRadius:10, cursor:"pointer",
            border:`2px solid ${selected===o.id ? "#1A1008" : "#E8E0D5"}`,
            background: selected===o.id ? "#FDFCFA" : "#fff",
            transition:"border-color 0.2s, background 0.2s",
          }}>
            <div style={{ display:"flex", alignItems:"center", gap:14 }}>
              <div style={{
                width:18, height:18, borderRadius:"50%",
                border:`2px solid ${selected===o.id ? "#1A1008" : "#C4B8A8"}`,
                display:"flex", alignItems:"center", justifyContent:"center",
                transition:"border-color 0.2s",
              }}>
                {selected===o.id && <div style={{ width:8, height:8, borderRadius:"50%", background:"#1A1008" }}/>}
              </div>
              <div style={{ textAlign:"left" }}>
                <p style={{ fontFamily:"Jost", fontSize:13, fontWeight:600, color:"#1A1008", marginBottom:2 }}>{o.label}</p>
                <p style={{ fontFamily:"Jost", fontSize:12, color:"#8C7B6E" }}>{o.sub} · {o.note}</p>
              </div>
            </div>
            <span style={{ fontFamily:"Jost", fontSize:14, fontWeight:600, color: o.price==="Free"?"#C5A468":"#1A1008" }}>{o.price}</span>
          </button>
        ))}
      </div>
      <div style={{ display:"flex", gap:12 }}>
        <button onClick={onBack} style={{ background:"none", border:"1.5px solid #E8E0D5", color:"#1A1008", fontFamily:"Jost", fontSize:12, fontWeight:600, letterSpacing:"0.12em", padding:"14px 24px", borderRadius:6, cursor:"pointer" }}>
          BACK
        </button>
        <PrimaryBtn full onClick={onNext}>CONTINUE TO PAYMENT <IconArrowRight size={15}/></PrimaryBtn>
      </div>
    </div>
  );
}

/* ─── Step 3: Payment ───────────────────────────────────────────── */
function StepPayment({ data, setData, onPlace, onBack, loading }) {
  function fmt(val, t) {
    if (t==="card") return val.replace(/\D/g,"").slice(0,16).replace(/(.{4})/g,"$1 ").trim();
    if (t==="exp")  return val.replace(/\D/g,"").slice(0,4).replace(/^(.{2})(.)/,"$1/$2");
    if (t==="cvv")  return val.replace(/\D/g,"").slice(0,4);
    return val;
  }
  return (
    <div>
      <h2 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:26, fontWeight:500, color:"#1A1008", marginBottom:8 }}>Payment Details</h2>
      <p style={{ fontFamily:"Jost", fontSize:12, color:"#8C7B6E", marginBottom:24 }}>All transactions are encrypted and secure.</p>

      {/* Card type icons */}
      <div style={{ display:"flex", gap:8, marginBottom:20 }}>
        {["VISA","MC","AMEX","PAYPAL"].map(c => (
          <div key={c} style={{ background:"#F2EDE7", border:"1px solid #E8E0D5", borderRadius:5, padding:"5px 10px",
            fontFamily:"Jost", fontSize:10, fontWeight:700, color:"#6B5744", letterSpacing:"0.05em" }}>{c}</div>
        ))}
      </div>

      <div style={{ display:"flex", flexWrap:"wrap", gap:16, marginBottom:32 }}>
        <Field label="Cardholder Name" value={data.name} onChange={v=>setData(d=>({...d,name:v}))} placeholder="As it appears on card" required />
        <Field label="Card Number" value={data.card} onChange={v=>setData(d=>({...d,card:fmt(v,"card")}))} placeholder="1234 5678 9012 3456" inputMode="numeric" required />
        <Field label="Expiry" half value={data.exp} onChange={v=>setData(d=>({...d,exp:fmt(v,"exp")}))} placeholder="MM/YY" inputMode="numeric" required />
        <Field label="CVV" half value={data.cvv} onChange={v=>setData(d=>({...d,cvv:fmt(v,"cvv")}))} placeholder="123" type="password" required />
      </div>

      <div style={{ display:"flex", gap:12 }}>
        <button onClick={onBack} style={{ background:"none", border:"1.5px solid #E8E0D5", color:"#1A1008", fontFamily:"Jost", fontSize:12, fontWeight:600, letterSpacing:"0.12em", padding:"14px 24px", borderRadius:6, cursor:"pointer" }}>
          BACK
        </button>
        <PrimaryBtn full onClick={onPlace} style={{ opacity: loading?0.7:1 }}>
          {loading ? "PROCESSING…" : "PLACE ORDER"} <IconArrowRight size={15}/>
        </PrimaryBtn>
      </div>
      <p style={{ fontFamily:"Jost", fontSize:11, color:"#B8A99A", textAlign:"center", marginTop:12 }}>
        🔒 256-bit SSL encryption · This is a demo — no real payment is processed
      </p>
    </div>
  );
}

/* ─── Order Summary Panel ───────────────────────────────────────── */
function CheckoutSummary() {
  const { cart, cartTotal } = useCart();
  const shipping = cartTotal >= 200 ? 0 : 12;
  const total    = cartTotal + shipping + cartTotal * 0.08;
  return (
    <div style={{ background:"#F7F3EE", borderRadius:12, padding:"28px 24px", width:300, flexShrink:0 }}>
      <h3 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:20, fontWeight:500, marginBottom:20 }}>Your Order</h3>
      {cart.map(item => (
        <div key={item.cartKey} style={{ display:"flex", gap:12, marginBottom:14, alignItems:"center" }}>
          <div style={{ width:54, height:68, borderRadius:6, overflow:"hidden", background:"#EDE8E0", position:"relative", flexShrink:0 }}>
            <img src={item.image} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
            <span style={{ position:"absolute", top:-5, right:-5, width:18, height:18, borderRadius:"50%",
              background:"#1A1008", color:"#fff", fontFamily:"Jost", fontSize:10, fontWeight:700,
              display:"flex", alignItems:"center", justifyContent:"center" }}>{item.quantity}</span>
          </div>
          <div style={{ flex:1, minWidth:0 }}>
            <p style={{ fontFamily:"Jost", fontSize:12, color:"#1A1008", fontWeight:500, marginBottom:2, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{item.name}</p>
            <p style={{ fontFamily:"Jost", fontSize:11, color:"#8C7B6E" }}>{item.color} · {item.size}</p>
          </div>
          <span style={{ fontFamily:"Jost", fontSize:13, fontWeight:500, color:"#1A1008", flexShrink:0 }}>${(item.price*item.quantity).toFixed(2)}</span>
        </div>
      ))}
      <div style={{ borderTop:"1px solid #E8E0D5", marginTop:16, paddingTop:16 }}>
        {[["Subtotal", `$${cartTotal.toFixed(2)}`], ["Shipping", shipping===0?"Free":`$${shipping.toFixed(2)}`], ["Tax", `$${(cartTotal*0.08).toFixed(2)}`]].map(([l,v]) => (
          <div key={l} style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
            <span style={{ fontFamily:"Jost", fontSize:12, color:"#8C7B6E" }}>{l}</span>
            <span style={{ fontFamily:"Jost", fontSize:12, color: l==="Shipping"&&shipping===0?"#C5A468":"#1A1008", fontWeight:500 }}>{v}</span>
          </div>
        ))}
        <div style={{ display:"flex", justifyContent:"space-between", borderTop:"1px solid #E8E0D5", paddingTop:14, marginTop:8 }}>
          <span style={{ fontFamily:"Jost", fontSize:13, fontWeight:700 }}>Total</span>
          <span style={{ fontFamily:"Cormorant Garamond, serif", fontSize:20, fontWeight:600 }}>${total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

/* ─── Success Screen ────────────────────────────────────────────── */
function SuccessScreen({ order }) {
  const { navigate } = useApp();
  return (
    <div style={{ minHeight:"80vh", display:"flex", alignItems:"center", justifyContent:"center", padding:"40px 20px" }}>
      <div style={{ textAlign:"center", maxWidth:540 }}>
        <div style={{ width:72, height:72, borderRadius:"50%", background:"#EEF7EC", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 24px" }}>
          <IconCheck size={32} />
        </div>
        <p style={{ fontFamily:"Jost", fontSize:11, fontWeight:600, letterSpacing:"0.18em", color:"#C5A468", marginBottom:12 }}>ORDER CONFIRMED</p>
        <h1 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:"clamp(32px,5vw,52px)", fontWeight:500, color:"#1A1008", marginBottom:16, lineHeight:1.1 }}>
          Thank you for your order
        </h1>
        <p style={{ fontFamily:"Jost", fontSize:14, color:"#8C7B6E", lineHeight:1.7, marginBottom:8 }}>
          Your order <strong style={{ color:"#1A1008" }}>#{order}</strong> has been received and is being prepared with care.
        </p>
        <p style={{ fontFamily:"Jost", fontSize:13, color:"#B8A99A", marginBottom:36 }}>
          A confirmation email will be sent to you shortly.
        </p>
        <div style={{ background:"#F7F3EE", borderRadius:10, padding:"20px 24px", marginBottom:36, textAlign:"left" }}>
          <p style={{ fontFamily:"Jost", fontSize:12, fontWeight:600, letterSpacing:"0.1em", color:"#1A1008", marginBottom:12 }}>WHAT HAPPENS NEXT?</p>
          {["Your order is being processed","You'll receive a shipping confirmation with tracking","Your order arrives in 3–5 business days"].map((s,i) => (
            <div key={i} style={{ display:"flex", gap:12, alignItems:"center", marginBottom:i<2?10:0 }}>
              <div style={{ width:22, height:22, borderRadius:"50%", background:"#1A1008", color:"#FAF9F7", fontFamily:"Jost", fontSize:11, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>{i+1}</div>
              <span style={{ fontFamily:"Jost", fontSize:13, color:"#6B5744" }}>{s}</span>
            </div>
          ))}
        </div>
        <PrimaryBtn onClick={() => navigate("home")}>CONTINUE SHOPPING <IconArrowRight size={15}/></PrimaryBtn>
      </div>
    </div>
  );
}

/* ─── CheckoutPage ──────────────────────────────────────────────── */
function CheckoutPage() {
  const { clearCart } = useCart();
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [order, setOrder] = useState("");
  const [loading, setLoading] = useState(false);
  const [info, setInfo] = useState({ email:"", phone:"", firstName:"", lastName:"", address:"", apt:"", city:"", zip:"", country:"United States" });
  const [ship, setShip] = useState("standard");
  const [pay,  setPay]  = useState({ name:"", card:"", exp:"", cvv:"" });

  function placeOrder() {
    if (!pay.name || !pay.card) return;
    setLoading(true);
    setTimeout(() => {
      const num = "KNK-" + Math.random().toString(36).slice(2,8).toUpperCase();
      setOrder(num);
      clearCart();
      setDone(true);
      setLoading(false);
    }, 1800);
  }

  if (done) return (
    <div className="page-enter">
      <Navbar />
      <div style={{ paddingTop:68 }}>
        <SuccessScreen order={order} />
      </div>
    </div>
  );

  return (
    <div className="page-enter">
      <Navbar />
      <div style={{ paddingTop:68, minHeight:"80vh", background:"#FAF9F7" }}>
        <div className="container" style={{ padding:"48px 40px 80px" }}>
          <div style={{ textAlign:"center", marginBottom:8 }}>
            <h1 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:"clamp(28px,4vw,44px)", fontWeight:500, color:"#1A1008", marginBottom:6 }}>Checkout</h1>
          </div>
          <ProgressBar step={step} />
          <div style={{ display:"flex", gap:40, alignItems:"flex-start", flexWrap:"wrap", justifyContent:"center" }}>
            {/* Form */}
            <div style={{ flex:1, minWidth:300, maxWidth:600 }}>
              {step===0 && <StepInfo data={info} setData={setInfo} onNext={() => setStep(1)} />}
              {step===1 && <StepShipping selected={ship} setSelected={setShip} onNext={() => setStep(2)} onBack={() => setStep(0)} />}
              {step===2 && <StepPayment data={pay} setData={setPay} onPlace={placeOrder} onBack={() => setStep(1)} loading={loading} />}
            </div>
            {/* Summary */}
            <CheckoutSummary />
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { CheckoutPage });
