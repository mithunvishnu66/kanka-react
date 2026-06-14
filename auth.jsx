// auth.jsx — Customer account pages: login, signup, forgot password,
// account dashboard, orders, addresses, profile
const { useState, useEffect } = React;
const {
  Navbar, Footer, PrimaryBtn, SectionHeader, useApp,
  IconArrowRight, IconCheck, IconX,
} = window;

/* ─── Shared form styles ────────────────────────────────────────────── */
const formStyles = {
  field: {
    width: "100%", fontFamily: "Jost", fontSize: 14, color: "#1A1008",
    border: "1.5px solid #E8E0D5", background: "#fff",
    outline: "none", padding: "12px 16px", borderRadius: 8,
    transition: "border-color 0.2s",
  },
  fieldFocus: { borderColor: "#1A1008" },
  label: {
    fontFamily: "Jost", fontSize: 11, fontWeight: 600,
    letterSpacing: "0.1em", color: "#6B5744",
    display: "block", marginBottom: 7,
  },
  errorMsg: {
    background: "#FCEEEC", color: "#C0392B",
    fontFamily: "Jost", fontSize: 12,
    padding: "10px 14px", borderRadius: 6, marginBottom: 16,
  },
  successMsg: {
    background: "#EEF7EC", color: "#2D5A1B",
    fontFamily: "Jost", fontSize: 12,
    padding: "10px 14px", borderRadius: 6, marginBottom: 16,
  },
  linkBtn: {
    background: "none", border: "none", cursor: "pointer",
    fontFamily: "Jost", fontSize: 13, color: "#C5A468",
    textDecoration: "underline", textUnderlineOffset: 3,
  },
};

function AuthCard({ title, subtitle, children, footer }) {
  return (
    <div className="page-enter">
      <Navbar />
      <div style={{ paddingTop: 68, minHeight: "80vh", background: "#FAF9F7" }}>
        <div style={{
          maxWidth: 440, margin: "0 auto",
          padding: "60px 40px 80px", textAlign: "left",
        }}>
          <p style={{
            fontFamily: "Jost", fontSize: 11, fontWeight: 600,
            letterSpacing: "0.18em", color: "#C5A468", marginBottom: 10, textAlign: "center",
          }}>KANKA</p>
          <h1 style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "clamp(32px,4vw,46px)", fontWeight: 500,
            color: "#1A1008", lineHeight: 1.1, marginBottom: 10, textAlign: "center",
          }}>{title}</h1>
          {subtitle && (
            <p style={{
              fontFamily: "Jost", fontSize: 13, color: "#8C7B6E",
              textAlign: "center", marginBottom: 36, lineHeight: 1.6,
            }}>{subtitle}</p>
          )}
          {children}
          {footer && (
            <div style={{
              textAlign: "center", marginTop: 28,
              paddingTop: 24, borderTop: "1px solid #EDE8E0",
            }}>{footer}</div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
/* LOGIN PAGE                                                          */
/* ═══════════════════════════════════════════════════════════════════ */
function LoginPage() {
  const { navigate } = useApp();
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [busy,     setBusy]     = useState(false);
  const [err,      setErr]      = useState("");
  const [focused,  setFocused]  = useState(null);

  async function submit(e) {
    e.preventDefault();
    setErr(""); setBusy(true);
    try {
      await window.auth.login(email, password);
      navigate("account");
    } catch (e2) {
      setErr(e2.message);
    } finally { setBusy(false); }
  }

  return (
    <AuthCard
      title="Welcome Back"
      subtitle="Sign in to your Kanka account"
      footer={
        <p style={{ fontFamily:"Jost", fontSize:13, color:"#6B5744" }}>
          New to Kanka?{" "}
          <button style={formStyles.linkBtn} onClick={() => navigate("signup")}>
            Create an account
          </button>
        </p>
      }>
      <form onSubmit={submit} style={{ display:"flex", flexDirection:"column", gap:16 }}>
        {err && <div style={formStyles.errorMsg}>{err}</div>}

        <div>
          <label style={formStyles.label}>EMAIL ADDRESS</label>
          <input type="email" required autoFocus value={email}
            onChange={e=>setEmail(e.target.value)}
            onFocus={()=>setFocused("email")} onBlur={()=>setFocused(null)}
            placeholder="you@example.com"
            style={{ ...formStyles.field, ...(focused==="email"?formStyles.fieldFocus:{}) }} />
        </div>

        <div>
          <label style={formStyles.label}>PASSWORD</label>
          <input type="password" required value={password}
            onChange={e=>setPassword(e.target.value)}
            onFocus={()=>setFocused("pwd")} onBlur={()=>setFocused(null)}
            placeholder="••••••••"
            style={{ ...formStyles.field, ...(focused==="pwd"?formStyles.fieldFocus:{}) }} />
        </div>

        <div style={{ textAlign:"right", marginTop:-4 }}>
          <button type="button" style={formStyles.linkBtn}
            onClick={() => navigate("forgot")}>
            Forgot password?
          </button>
        </div>

        <PrimaryBtn full onClick={submit}>
          {busy ? "SIGNING IN…" : "SIGN IN"} {!busy && <IconArrowRight size={15}/>}
        </PrimaryBtn>
      </form>
    </AuthCard>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
/* SIGNUP PAGE                                                         */
/* ═══════════════════════════════════════════════════════════════════ */
function SignupPage() {
  const { navigate } = useApp();
  const [fullName, setFullName] = useState("");
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [busy,     setBusy]     = useState(false);
  const [err,      setErr]      = useState("");
  const [success,  setSuccess]  = useState(false);
  const [focused,  setFocused]  = useState(null);

  async function submit(e) {
    e.preventDefault();
    setErr("");
    if (password.length < 6) {
      setErr("Password must be at least 6 characters");
      return;
    }
    setBusy(true);
    try {
      const result = await window.auth.signup(email, password, fullName);
      // If email confirmation is required, show success message.
      // Otherwise, log them in.
      if (window.auth.current) {
        navigate("account");
      } else {
        setSuccess(true);
      }
    } catch (e2) {
      setErr(e2.message);
    } finally { setBusy(false); }
  }

  if (success) {
    return (
      <AuthCard
        title="Check Your Email"
        subtitle="We sent a confirmation link to your inbox."
        footer={
          <button style={formStyles.linkBtn} onClick={() => navigate("login")}>
            ← Back to sign in
          </button>
        }>
        <div style={{ textAlign:"center", padding:"20px 0" }}>
          <div style={{
            width:56, height:56, borderRadius:"50%", background:"#C5A468",
            display:"flex", alignItems:"center", justifyContent:"center",
            margin:"0 auto 20px", color:"#FAF9F7",
          }}>
            <IconCheck size={24} />
          </div>
          <p style={{ fontFamily:"Jost", fontSize:13, color:"#6B5744", lineHeight:1.7 }}>
            Please click the link in the email to confirm your account, then sign in.
          </p>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Create Account"
      subtitle="Join Kanka. Discover pieces crafted with intention."
      footer={
        <p style={{ fontFamily:"Jost", fontSize:13, color:"#6B5744" }}>
          Already have an account?{" "}
          <button style={formStyles.linkBtn} onClick={() => navigate("login")}>
            Sign in
          </button>
        </p>
      }>
      <form onSubmit={submit} style={{ display:"flex", flexDirection:"column", gap:16 }}>
        {err && <div style={formStyles.errorMsg}>{err}</div>}

        <div>
          <label style={formStyles.label}>FULL NAME</label>
          <input type="text" required autoFocus value={fullName}
            onChange={e=>setFullName(e.target.value)}
            onFocus={()=>setFocused("name")} onBlur={()=>setFocused(null)}
            placeholder="Your full name"
            style={{ ...formStyles.field, ...(focused==="name"?formStyles.fieldFocus:{}) }} />
        </div>

        <div>
          <label style={formStyles.label}>EMAIL ADDRESS</label>
          <input type="email" required value={email}
            onChange={e=>setEmail(e.target.value)}
            onFocus={()=>setFocused("email")} onBlur={()=>setFocused(null)}
            placeholder="you@example.com"
            style={{ ...formStyles.field, ...(focused==="email"?formStyles.fieldFocus:{}) }} />
        </div>

        <div>
          <label style={formStyles.label}>PASSWORD</label>
          <input type="password" required value={password}
            onChange={e=>setPassword(e.target.value)}
            onFocus={()=>setFocused("pwd")} onBlur={()=>setFocused(null)}
            placeholder="At least 6 characters"
            style={{ ...formStyles.field, ...(focused==="pwd"?formStyles.fieldFocus:{}) }} />
        </div>

        <p style={{ fontFamily:"Jost", fontSize:11, color:"#8C7B6E", marginTop:4 }}>
          By creating an account, you agree to our Terms of Service and Privacy Policy.
        </p>

        <PrimaryBtn full onClick={submit}>
          {busy ? "CREATING…" : "CREATE ACCOUNT"} {!busy && <IconArrowRight size={15}/>}
        </PrimaryBtn>
      </form>
    </AuthCard>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
/* FORGOT PASSWORD PAGE                                                */
/* ═══════════════════════════════════════════════════════════════════ */
function ForgotPasswordPage() {
  const { navigate } = useApp();
  const [email,   setEmail]   = useState("");
  const [busy,    setBusy]    = useState(false);
  const [err,     setErr]     = useState("");
  const [sent,    setSent]    = useState(false);
  const [focused, setFocused] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setErr(""); setBusy(true);
    try {
      await window.auth.resetPassword(email);
      setSent(true);
    } catch (e2) {
      setErr(e2.message);
    } finally { setBusy(false); }
  }

  if (sent) {
    return (
      <AuthCard
        title="Reset Link Sent"
        subtitle={`We've sent a password reset link to ${email}`}
        footer={
          <button style={formStyles.linkBtn} onClick={() => navigate("login")}>
            ← Back to sign in
          </button>
        }>
        <div style={{ textAlign:"center", padding:"20px 0" }}>
          <div style={{
            width:56, height:56, borderRadius:"50%", background:"#C5A468",
            display:"flex", alignItems:"center", justifyContent:"center",
            margin:"0 auto 20px", color:"#FAF9F7",
          }}>
            <IconCheck size={24} />
          </div>
          <p style={{ fontFamily:"Jost", fontSize:13, color:"#6B5744", lineHeight:1.7 }}>
            Check your inbox and click the link to reset your password.
            The link expires in 1 hour.
          </p>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Forgot Password"
      subtitle="Enter your email and we'll send you a reset link."
      footer={
        <button style={formStyles.linkBtn} onClick={() => navigate("login")}>
          ← Back to sign in
        </button>
      }>
      <form onSubmit={submit} style={{ display:"flex", flexDirection:"column", gap:16 }}>
        {err && <div style={formStyles.errorMsg}>{err}</div>}

        <div>
          <label style={formStyles.label}>EMAIL ADDRESS</label>
          <input type="email" required autoFocus value={email}
            onChange={e=>setEmail(e.target.value)}
            onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)}
            placeholder="you@example.com"
            style={{ ...formStyles.field, ...(focused?formStyles.fieldFocus:{}) }} />
        </div>

        <PrimaryBtn full onClick={submit}>
          {busy ? "SENDING…" : "SEND RESET LINK"} {!busy && <IconArrowRight size={15}/>}
        </PrimaryBtn>
      </form>
    </AuthCard>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
/* SHARED: ACCOUNT LAYOUT WITH SIDEBAR                                 */
/* ═══════════════════════════════════════════════════════════════════ */
function AccountLayout({ active, children }) {
  const { navigate } = useApp();
  const user = window.auth.current?.user;

  async function logout() {
    if (!confirm("Sign out of your account?")) return;
    await window.auth.logout();
    navigate("home");
  }

  const menuItems = [
    { id:"account",   label:"Account Overview" },
    { id:"orders",    label:"My Orders" },
    { id:"addresses", label:"My Addresses" },
    { id:"profile",   label:"Profile Settings" },
  ];

  return (
    <div className="page-enter">
      <Navbar />
      <div style={{ paddingTop:68, minHeight:"80vh" }}>
        {/* Header */}
        <div style={{ background:"#F7F3EE", borderBottom:"1px solid #EDE8E0", padding:"40px 0" }}>
          <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 40px" }}>
            <p style={{
              fontFamily:"Jost", fontSize:11, fontWeight:600,
              letterSpacing:"0.18em", color:"#C5A468", marginBottom:8,
            }}>YOUR ACCOUNT</p>
            <h1 style={{
              fontFamily:"Cormorant Garamond, serif", fontSize:"clamp(32px,4vw,48px)",
              fontWeight:500, color:"#1A1008", lineHeight:1.05,
            }}>Hello, {user?.user_metadata?.full_name?.split(" ")[0] || "there"}</h1>
          </div>
        </div>

        {/* Body */}
        <div style={{ maxWidth:1280, margin:"0 auto", padding:"40px 40px 80px" }}>
          <div style={{ display:"flex", gap:48, alignItems:"flex-start", flexWrap:"wrap" }}>
            {/* Sidebar */}
            <aside style={{ width:220, flexShrink:0 }}>
              {menuItems.map(m => (
                <button key={m.id} onClick={() => navigate(m.id)} style={{
                  display:"block", width:"100%", textAlign:"left",
                  background:"none", border:"none", cursor:"pointer",
                  fontFamily:"Jost", fontSize:13, padding:"12px 0",
                  borderBottom:"1px solid #EDE8E0",
                  color: active===m.id ? "#1A1008" : "#8C7B6E",
                  fontWeight: active===m.id ? 600 : 400,
                  letterSpacing: active===m.id ? "0.02em" : "0",
                  transition: "color 0.2s",
                }}>{m.label}</button>
              ))}
              <button onClick={logout} style={{
                display:"block", width:"100%", textAlign:"left",
                background:"none", border:"none", cursor:"pointer",
                fontFamily:"Jost", fontSize:13, padding:"12px 0",
                color:"#C0392B", marginTop:8,
              }}>Sign Out</button>
            </aside>

            {/* Content */}
            <div style={{ flex:1, minWidth:300 }}>{children}</div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
/* ACCOUNT DASHBOARD (overview)                                        */
/* ═══════════════════════════════════════════════════════════════════ */
function AccountPage() {
  const { navigate } = useApp();
  const user = window.auth.current?.user;
  const [stats, setStats] = useState({ orders:0, addresses:0 });

  useEffect(() => {
    (async () => {
      const [o, a] = await Promise.all([
        window.auth.getOrders(),
        window.auth.getAddresses(),
      ]);
      setStats({ orders:o.length, addresses:a.length });
    })();
  }, []);

  const cards = [
    { id:"orders", label:"MY ORDERS", value:stats.orders,
      subtitle:stats.orders===1?"order placed":"orders placed" },
    { id:"addresses", label:"ADDRESSES", value:stats.addresses,
      subtitle:stats.addresses===1?"saved address":"saved addresses" },
    { id:"profile", label:"PROFILE", value:"✎",
      subtitle:"Edit your details" },
  ];

  return (
    <AccountLayout active="account">
      <p style={{
        fontFamily:"Jost", fontSize:14, color:"#6B5744",
        lineHeight:1.7, marginBottom:32, maxWidth:520,
      }}>
        Welcome to your Kanka account. Manage your orders, addresses, and profile
        below. Need help? <span style={{ color:"#C5A468", cursor:"pointer" }}
        onClick={() => navigate("contact")}>Contact us</span>.
      </p>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:18 }}>
        {cards.map(c => (
          <div key={c.id} onClick={() => navigate(c.id)} style={{
            background:"#F7F3EE", borderRadius:12, padding:"28px 24px",
            cursor:"pointer", transition:"transform 0.2s, box-shadow 0.2s",
            borderTop:"3px solid #C5A468",
          }}
          onMouseEnter={e => { e.currentTarget.style.transform="translateY(-3px)";
            e.currentTarget.style.boxShadow="0 10px 24px rgba(0,0,0,0.05)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform="";
            e.currentTarget.style.boxShadow=""; }}>
            <p style={{
              fontFamily:"Jost", fontSize:10, fontWeight:600,
              letterSpacing:"0.16em", color:"#8C7B6E", marginBottom:14,
            }}>{c.label}</p>
            <p style={{
              fontFamily:"Cormorant Garamond, serif", fontSize:42,
              fontWeight:500, color:"#1A1008", marginBottom:6, lineHeight:1,
            }}>{c.value}</p>
            <p style={{ fontFamily:"Jost", fontSize:12, color:"#6B5744" }}>{c.subtitle}</p>
          </div>
        ))}
      </div>

      <div style={{
        marginTop:40, padding:"24px 28px", background:"#1A1008",
        borderRadius:12, color:"#FAF9F7",
      }}>
        <p style={{
          fontFamily:"Jost", fontSize:11, fontWeight:600,
          letterSpacing:"0.16em", color:"#C5A468", marginBottom:10,
        }}>EMAIL ON FILE</p>
        <p style={{ fontFamily:"Jost", fontSize:14 }}>{user?.email}</p>
      </div>
    </AccountLayout>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
/* MY ORDERS PAGE                                                      */
/* ═══════════════════════════════════════════════════════════════════ */
function OrdersPage() {
  const { navigate } = useApp();
  const [orders,  setOrders]  = useState(null);

  useEffect(() => {
    window.auth.getOrders().then(setOrders);
  }, []);

  if (orders === null) {
    return (
      <AccountLayout active="orders">
        <p style={{ fontFamily:"Jost", fontSize:13, color:"#8C7B6E" }}>Loading…</p>
      </AccountLayout>
    );
  }

  if (orders.length === 0) {
    return (
      <AccountLayout active="orders">
        <div style={{
          textAlign:"center", padding:"60px 20px",
          background:"#F7F3EE", borderRadius:12,
        }}>
          <div style={{ fontSize:42, marginBottom:14 }}>🛍</div>
          <h2 style={{
            fontFamily:"Cormorant Garamond, serif", fontSize:28,
            fontWeight:500, color:"#1A1008", marginBottom:10,
          }}>No orders yet</h2>
          <p style={{
            fontFamily:"Jost", fontSize:14, color:"#8C7B6E",
            marginBottom:28, lineHeight:1.6,
          }}>
            Discover our collection and place your first order.
          </p>
          <PrimaryBtn onClick={() => navigate("listing", { listFilter:"all" })}>
            SHOP NOW <IconArrowRight size={15}/>
          </PrimaryBtn>
        </div>
      </AccountLayout>
    );
  }

  const statusColors = {
    pending:   "#C5A468",
    paid:      "#2D5A1B",
    packed:    "#2D5A1B",
    shipped:   "#2D5A1B",
    delivered: "#2D5A1B",
    cancelled: "#C0392B",
    refunded:  "#C0392B",
  };

  return (
    <AccountLayout active="orders">
      <h2 style={{
        fontFamily:"Cormorant Garamond, serif", fontSize:28,
        fontWeight:500, color:"#1A1008", marginBottom:24,
      }}>Order History</h2>

      <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
        {orders.map(o => (
          <div key={o.id} style={{
            background:"#fff", border:"1px solid #EDE8E0",
            borderRadius:12, padding:"22px 24px",
          }}>
            <div style={{
              display:"flex", justifyContent:"space-between",
              alignItems:"flex-start", flexWrap:"wrap", gap:12, marginBottom:14,
            }}>
              <div>
                <p style={{
                  fontFamily:"Jost", fontSize:11, fontWeight:600,
                  letterSpacing:"0.13em", color:"#C5A468", marginBottom:4,
                }}>{o.order_number}</p>
                <p style={{ fontFamily:"Jost", fontSize:12, color:"#8C7B6E" }}>
                  Placed {new Date(o.created_at).toLocaleDateString("en-IN",
                    { day:"numeric", month:"long", year:"numeric" })}
                </p>
              </div>
              <span style={{
                fontFamily:"Jost", fontSize:11, fontWeight:600,
                letterSpacing:"0.1em", textTransform:"uppercase",
                color: statusColors[o.status] || "#8C7B6E",
                background: "rgba(0,0,0,0.03)",
                padding:"5px 12px", borderRadius:4,
              }}>{o.status}</span>
            </div>

            {/* Items */}
            <div style={{ borderTop:"1px solid #EDE8E0", paddingTop:14, marginBottom:14 }}>
              {(o.order_items || []).map(item => (
                <div key={item.id} style={{
                  display:"flex", justifyContent:"space-between",
                  fontFamily:"Jost", fontSize:13, color:"#6B5744",
                  padding:"4px 0",
                }}>
                  <span>{item.product_name} ({item.color} · {item.size}) × {item.quantity}</span>
                  <span>${(item.unit_price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div style={{
              display:"flex", justifyContent:"space-between", alignItems:"center",
              borderTop:"1px solid #EDE8E0", paddingTop:14,
            }}>
              <p style={{
                fontFamily:"Jost", fontSize:12, color:"#8C7B6E",
              }}>{(o.order_items||[]).length} item{(o.order_items||[]).length===1?"":"s"}</p>
              <p style={{
                fontFamily:"Cormorant Garamond, serif", fontSize:20,
                fontWeight:600, color:"#1A1008",
              }}>${parseFloat(o.total).toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>
    </AccountLayout>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
/* ADDRESSES PAGE                                                      */
/* ═══════════════════════════════════════════════════════════════════ */
function AddressesPage() {
  const [addresses, setAddresses] = useState(null);
  const [showForm,  setShowForm]  = useState(false);
  const [busy,      setBusy]      = useState(false);
  const [err,       setErr]       = useState("");
  const [focused,   setFocused]   = useState(null);
  const [form, setForm] = useState({
    label:"Home", full_name:"", phone:"",
    line1:"", line2:"", city:"", state:"",
    postal_code:"", country:"IN", is_default:false,
  });

  useEffect(() => {
    window.auth.getAddresses().then(setAddresses);
  }, []);

  async function save(e) {
    e.preventDefault();
    setErr(""); setBusy(true);
    try {
      const saved = await window.auth.addAddress(form);
      setAddresses(a => [saved, ...a]);
      setShowForm(false);
      setForm({ label:"Home", full_name:"", phone:"", line1:"", line2:"",
        city:"", state:"", postal_code:"", country:"IN", is_default:false });
    } catch (e2) { setErr(e2.message); }
    finally { setBusy(false); }
  }

  async function remove(id) {
    if (!confirm("Delete this address?")) return;
    try {
      await window.auth.deleteAddress(id);
      setAddresses(a => a.filter(x => x.id !== id));
    } catch (e) { alert(e.message); }
  }

  if (addresses === null) {
    return (
      <AccountLayout active="addresses">
        <p style={{ fontFamily:"Jost", fontSize:13, color:"#8C7B6E" }}>Loading…</p>
      </AccountLayout>
    );
  }

  return (
    <AccountLayout active="addresses">
      <div style={{
        display:"flex", justifyContent:"space-between",
        alignItems:"center", marginBottom:24, flexWrap:"wrap", gap:12,
      }}>
        <h2 style={{
          fontFamily:"Cormorant Garamond, serif", fontSize:28,
          fontWeight:500, color:"#1A1008",
        }}>Saved Addresses</h2>
        {!showForm && (
          <PrimaryBtn onClick={() => setShowForm(true)}>
            + ADD NEW ADDRESS
          </PrimaryBtn>
        )}
      </div>

      {/* Form */}
      {showForm && (
        <form onSubmit={save} style={{
          background:"#F7F3EE", borderRadius:12, padding:28, marginBottom:24,
        }}>
          <h3 style={{
            fontFamily:"Cormorant Garamond, serif", fontSize:20,
            fontWeight:500, color:"#1A1008", marginBottom:18,
          }}>New Address</h3>

          {err && <div style={formStyles.errorMsg}>{err}</div>}

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:14 }}>
            <div>
              <label style={formStyles.label}>FULL NAME *</label>
              <input required value={form.full_name}
                onChange={e=>setForm({...form,full_name:e.target.value})}
                onFocus={()=>setFocused("n")} onBlur={()=>setFocused(null)}
                style={{ ...formStyles.field, ...(focused==="n"?formStyles.fieldFocus:{}) }} />
            </div>
            <div>
              <label style={formStyles.label}>PHONE *</label>
              <input required value={form.phone}
                onChange={e=>setForm({...form,phone:e.target.value})}
                onFocus={()=>setFocused("p")} onBlur={()=>setFocused(null)}
                placeholder="+91 ..."
                style={{ ...formStyles.field, ...(focused==="p"?formStyles.fieldFocus:{}) }} />
            </div>
          </div>

          <div style={{ marginBottom:14 }}>
            <label style={formStyles.label}>ADDRESS LINE 1 *</label>
            <input required value={form.line1}
              onChange={e=>setForm({...form,line1:e.target.value})}
              onFocus={()=>setFocused("l1")} onBlur={()=>setFocused(null)}
              placeholder="House, building, street"
              style={{ ...formStyles.field, ...(focused==="l1"?formStyles.fieldFocus:{}) }} />
          </div>

          <div style={{ marginBottom:14 }}>
            <label style={formStyles.label}>ADDRESS LINE 2</label>
            <input value={form.line2}
              onChange={e=>setForm({...form,line2:e.target.value})}
              onFocus={()=>setFocused("l2")} onBlur={()=>setFocused(null)}
              placeholder="Apartment, suite (optional)"
              style={{ ...formStyles.field, ...(focused==="l2"?formStyles.fieldFocus:{}) }} />
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"2fr 2fr 1fr", gap:14, marginBottom:18 }}>
            <div>
              <label style={formStyles.label}>CITY *</label>
              <input required value={form.city}
                onChange={e=>setForm({...form,city:e.target.value})}
                onFocus={()=>setFocused("c")} onBlur={()=>setFocused(null)}
                style={{ ...formStyles.field, ...(focused==="c"?formStyles.fieldFocus:{}) }} />
            </div>
            <div>
              <label style={formStyles.label}>STATE *</label>
              <input required value={form.state}
                onChange={e=>setForm({...form,state:e.target.value})}
                onFocus={()=>setFocused("s")} onBlur={()=>setFocused(null)}
                style={{ ...formStyles.field, ...(focused==="s"?formStyles.fieldFocus:{}) }} />
            </div>
            <div>
              <label style={formStyles.label}>PIN *</label>
              <input required value={form.postal_code}
                onChange={e=>setForm({...form,postal_code:e.target.value})}
                onFocus={()=>setFocused("z")} onBlur={()=>setFocused(null)}
                style={{ ...formStyles.field, ...(focused==="z"?formStyles.fieldFocus:{}) }} />
            </div>
          </div>

          <label style={{
            display:"flex", alignItems:"center", gap:10,
            fontFamily:"Jost", fontSize:13, color:"#6B5744",
            marginBottom:20, cursor:"pointer",
          }}>
            <input type="checkbox" checked={form.is_default}
              onChange={e=>setForm({...form,is_default:e.target.checked})} />
            Set as default address
          </label>

          <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
            <PrimaryBtn onClick={save}>{busy?"SAVING…":"SAVE ADDRESS"}</PrimaryBtn>
            <PrimaryBtn outline onClick={() => setShowForm(false)}>CANCEL</PrimaryBtn>
          </div>
        </form>
      )}

      {/* List */}
      {addresses.length === 0 && !showForm && (
        <div style={{
          textAlign:"center", padding:"60px 20px",
          background:"#F7F3EE", borderRadius:12,
        }}>
          <div style={{ fontSize:42, marginBottom:14 }}>📍</div>
          <h3 style={{
            fontFamily:"Cormorant Garamond, serif", fontSize:24,
            fontWeight:500, color:"#1A1008", marginBottom:10,
          }}>No saved addresses</h3>
          <p style={{
            fontFamily:"Jost", fontSize:13, color:"#8C7B6E", marginBottom:24,
          }}>Add an address to make checkout faster.</p>
          <PrimaryBtn onClick={() => setShowForm(true)}>+ ADD ADDRESS</PrimaryBtn>
        </div>
      )}

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:18 }}>
        {addresses.map(a => (
          <div key={a.id} style={{
            background:"#fff", border:"1px solid #EDE8E0",
            borderRadius:12, padding:"22px 24px", position:"relative",
          }}>
            {a.is_default && (
              <span style={{
                position:"absolute", top:14, right:14,
                fontFamily:"Jost", fontSize:10, fontWeight:600,
                letterSpacing:"0.1em", color:"#C5A468",
                background:"#FDF5E8", padding:"3px 10px", borderRadius:4,
              }}>DEFAULT</span>
            )}
            <p style={{
              fontFamily:"Jost", fontSize:10, fontWeight:600,
              letterSpacing:"0.13em", color:"#8C7B6E", marginBottom:8,
            }}>{a.label.toUpperCase()}</p>
            <p style={{
              fontFamily:"Jost", fontSize:14, fontWeight:600, color:"#1A1008", marginBottom:6,
            }}>{a.full_name}</p>
            <p style={{ fontFamily:"Jost", fontSize:13, color:"#6B5744", lineHeight:1.7 }}>
              {a.line1}{a.line2 && <>, {a.line2}</>}<br/>
              {a.city}, {a.state} {a.postal_code}<br/>
              {a.phone}
            </p>
            <button onClick={() => remove(a.id)} style={{
              marginTop:14, background:"none", border:"none", cursor:"pointer",
              fontFamily:"Jost", fontSize:12, color:"#C0392B",
              textDecoration:"underline", textUnderlineOffset:3,
            }}>Delete</button>
          </div>
        ))}
      </div>
    </AccountLayout>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
/* PROFILE SETTINGS PAGE                                               */
/* ═══════════════════════════════════════════════════════════════════ */
function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [form,    setForm]    = useState({ full_name:"", phone:"", marketing_consent:false });
  const [busy,    setBusy]    = useState(false);
  const [err,     setErr]     = useState("");
  const [success, setSuccess] = useState(false);
  const [focused, setFocused] = useState(null);

  useEffect(() => {
    window.auth.getProfile().then(p => {
      setProfile(p);
      if (p) setForm({
        full_name: p.full_name || "",
        phone: p.phone || "",
        marketing_consent: p.marketing_consent || false,
      });
    });
  }, []);

  async function save(e) {
    e.preventDefault();
    setErr(""); setSuccess(false); setBusy(true);
    try {
      await window.auth.updateProfile(form);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (e2) { setErr(e2.message); }
    finally { setBusy(false); }
  }

  if (!profile) {
    return (
      <AccountLayout active="profile">
        <p style={{ fontFamily:"Jost", fontSize:13, color:"#8C7B6E" }}>Loading…</p>
      </AccountLayout>
    );
  }

  return (
    <AccountLayout active="profile">
      <h2 style={{
        fontFamily:"Cormorant Garamond, serif", fontSize:28,
        fontWeight:500, color:"#1A1008", marginBottom:24,
      }}>Profile Settings</h2>

      <form onSubmit={save} style={{ maxWidth:480 }}>
        {err && <div style={formStyles.errorMsg}>{err}</div>}
        {success && <div style={formStyles.successMsg}>✓ Profile updated</div>}

        <div style={{ marginBottom:18 }}>
          <label style={formStyles.label}>EMAIL ADDRESS</label>
          <input value={profile.email} disabled
            style={{ ...formStyles.field, background:"#F7F3EE", color:"#8C7B6E", cursor:"not-allowed" }} />
          <p style={{ fontFamily:"Jost", fontSize:11, color:"#8C7B6E", marginTop:6 }}>
            Email cannot be changed. Contact support if needed.
          </p>
        </div>

        <div style={{ marginBottom:18 }}>
          <label style={formStyles.label}>FULL NAME</label>
          <input value={form.full_name}
            onChange={e=>setForm({...form,full_name:e.target.value})}
            onFocus={()=>setFocused("n")} onBlur={()=>setFocused(null)}
            style={{ ...formStyles.field, ...(focused==="n"?formStyles.fieldFocus:{}) }} />
        </div>

        <div style={{ marginBottom:18 }}>
          <label style={formStyles.label}>PHONE</label>
          <input value={form.phone}
            onChange={e=>setForm({...form,phone:e.target.value})}
            onFocus={()=>setFocused("p")} onBlur={()=>setFocused(null)}
            placeholder="+91 ..."
            style={{ ...formStyles.field, ...(focused==="p"?formStyles.fieldFocus:{}) }} />
        </div>

        <label style={{
          display:"flex", alignItems:"center", gap:10,
          fontFamily:"Jost", fontSize:13, color:"#6B5744",
          marginBottom:24, cursor:"pointer",
        }}>
          <input type="checkbox" checked={form.marketing_consent}
            onChange={e=>setForm({...form,marketing_consent:e.target.checked})} />
          Send me Kanka newsletter & exclusive offers
        </label>

        <PrimaryBtn onClick={save}>
          {busy ? "SAVING…" : "SAVE CHANGES"} {!busy && <IconCheck size={14}/>}
        </PrimaryBtn>
      </form>
    </AccountLayout>
  );
}

/* ─── Make available globally to app.jsx ───────────────────────────── */
Object.assign(window, {
  LoginPage, SignupPage, ForgotPasswordPage,
  AccountPage, OrdersPage, AddressesPage, ProfilePage,
});
