// other.jsx — About page & Contact page
const { useState } = React;
const { Navbar, Footer, PrimaryBtn, SectionHeader, useApp, IconArrowRight, IconCheck } = window;

/* ══════════════════════════════════════════════════════════════════
   ABOUT PAGE
══════════════════════════════════════════════════════════════════ */
function AboutPage() {
  const { navigate } = useApp();
  return (
    <div className="page-enter">
      <Navbar />
      <div style={{ paddingTop:68 }}>

        {/* Hero */}
        <section style={{ position:"relative", height:"65vh", minHeight:420, overflow:"hidden" }}>
          <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&h=900&auto=format&fit=crop&q=85"
            alt="About Kanka" style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"center 30%" }} />
          <div style={{ position:"absolute", inset:0, background:"linear-gradient(to right, rgba(10,6,2,0.72) 0%, rgba(10,6,2,0.3) 60%, transparent 100%)" }} />
          <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", justifyContent:"center", padding:"0 8vw" }}>
            <p style={{ fontFamily:"Jost", fontSize:11, fontWeight:600, letterSpacing:"0.2em", color:"#C5A468", marginBottom:16 }}>ABOUT KANKA</p>
            <h1 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:"clamp(42px,6vw,80px)", fontWeight:500, color:"#FAF9F7", lineHeight:1.0, marginBottom:16 }}>
              Crafted with<br/><em style={{ fontStyle:"italic", fontWeight:300 }}>intention.</em>
            </h1>
            <p style={{ fontFamily:"Jost", fontSize:14, fontWeight:300, color:"rgba(250,249,247,0.75)", maxWidth:380, lineHeight:1.7 }}>
              Where artisanship meets the modern silhouette.
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="section" style={{ background:"#FAF9F7" }}>
          <div className="container" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:80, alignItems:"center" }}>
            <div>
              <p style={{ fontFamily:"Jost", fontSize:11, fontWeight:600, letterSpacing:"0.18em", color:"#C5A468", marginBottom:14 }}>OUR STORY</p>
              <h2 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:"clamp(30px,3.5vw,48px)", fontWeight:500, color:"#1A1008", lineHeight:1.1, marginBottom:24 }}>
                Born from a love of beautiful things
              </h2>
              <p style={{ fontFamily:"Jost", fontSize:14, lineHeight:1.85, color:"#5C4033", marginBottom:18 }}>
                Kanka was founded in 2019 by Amara Osei, a Ghanaian-British designer who grew up between Accra and London. Frustrated by the false choice between fast fashion and unattainable luxury, she set out to create something different.
              </p>
              <p style={{ fontFamily:"Jost", fontSize:14, lineHeight:1.85, color:"#5C4033", marginBottom:28 }}>
                Each Kanka piece is designed in our London studio and produced in small batches by family-run ateliers in Portugal, Italy, and France — artisans who share our belief that beautiful clothing should also be made responsibly.
              </p>
              <PrimaryBtn outline onClick={() => navigate("listing",{listFilter:"all"})}>
                SHOP THE COLLECTION <IconArrowRight size={15}/>
              </PrimaryBtn>
            </div>
            <div style={{ borderRadius:14, overflow:"hidden", aspectRatio:"4/5" }}>
              <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=1000&auto=format&fit=crop&q=80"
                alt="Our Story" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section" style={{ background:"#F7F3EE" }}>
          <div className="container">
            <SectionHeader label="WHAT WE STAND FOR" title="Our Values" subtitle="Three commitments that guide every decision we make." />
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:32 }}>
              {[
                {
                  num:"01", title:"Radical Transparency",
                  text:"We publish the name, location, and wages of every atelier we work with. Our supply chain has nothing to hide.",
                  color:"#C5A468",
                },
                {
                  num:"02", title:"Timeless Over Trendy",
                  text:"We design pieces that transcend the season. Buy less, choose well — our garments are made to last a decade, not a year.",
                  color:"#8C7B6E",
                },
                {
                  num:"03", title:"Zero Waste Ambition",
                  text:"We cut fabric using zero-waste patterns and donate all offcuts to design schools. By 2027, we aim to be fully carbon-neutral.",
                  color:"#6B5744",
                },
              ].map(v => (
                <div key={v.num} style={{ background:"#FAF9F7", borderRadius:12, padding:"32px 28px", borderTop:`3px solid ${v.color}` }}>
                  <p style={{ fontFamily:"Cormorant Garamond, serif", fontSize:42, fontWeight:300, color:v.color, marginBottom:12 }}>{v.num}</p>
                  <h3 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:22, fontWeight:500, color:"#1A1008", marginBottom:12, lineHeight:1.2 }}>{v.title}</h3>
                  <p style={{ fontFamily:"Jost", fontSize:13, color:"#6B5744", lineHeight:1.75 }}>{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section style={{ background:"#1A1008", padding:"64px 40px" }}>
          <div className="container" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:32, textAlign:"center" }}>
            {[["2019","Founded"],["12","Atelier Partners"],["40+","Countries Shipped"],["98%","Customer Satisfaction"]].map(([n,l]) => (
              <div key={l}>
                <p style={{ fontFamily:"Cormorant Garamond, serif", fontSize:"clamp(36px,4vw,58px)", fontWeight:500, color:"#C5A468", marginBottom:8 }}>{n}</p>
                <p style={{ fontFamily:"Jost", fontSize:12, fontWeight:500, letterSpacing:"0.12em", color:"#B8A99A" }}>{l.toUpperCase()}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Press */}
        <section className="section" style={{ background:"#FAF9F7" }}>
          <div className="container" style={{ textAlign:"center" }}>
            <p style={{ fontFamily:"Jost", fontSize:11, fontWeight:600, letterSpacing:"0.18em", color:"#B8A99A", marginBottom:32 }}>AS SEEN IN</p>
            <div style={{ display:"flex", justifyContent:"center", alignItems:"center", gap:48, flexWrap:"wrap" }}>
              {["VOGUE","ELLE","HARPER'S BAZAAR","PORTER","REFINERY29"].map(p => (
                <span key={p} style={{ fontFamily:"Cormorant Garamond, serif", fontSize:20, fontWeight:600, letterSpacing:"0.15em", color:"#C4B8A8" }}>{p}</span>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   CONTACT PAGE
══════════════════════════════════════════════════════════════════ */
function ContactPage() {
  const [form, setForm] = useState({ name:"", email:"", subject:"General Enquiry", message:"" });
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    if (form.name && form.email && form.message) setSent(true);
  }

  const inputStyle = (field) => ({
    width:"100%", fontFamily:"Jost", fontSize:14, color:"#1A1008",
    border:`1.5px solid ${focused===field ? "#1A1008" : "#E8E0D5"}`,
    background:"#fff", outline:"none", padding:"12px 16px", borderRadius:8,
    transition:"border-color 0.2s",
  });

  const labelStyle = {
    fontFamily:"Jost", fontSize:11, fontWeight:600,
    letterSpacing:"0.1em", color:"#6B5744", display:"block", marginBottom:7,
  };

  return (
    <div className="page-enter">
      <Navbar />
      <div style={{ paddingTop:68 }}>

        {/* Header */}
        <section style={{ background:"#F7F3EE", padding:"56px 40px", borderBottom:"1px solid #EDE8E0" }}>
          <div className="container">
            <p style={{ fontFamily:"Jost", fontSize:11, fontWeight:600, letterSpacing:"0.18em", color:"#C5A468", marginBottom:12 }}>GET IN TOUCH</p>
            <h1 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:"clamp(36px,5vw,64px)", fontWeight:500, color:"#1A1008", lineHeight:1.05 }}>
              We'd love to<br/><em style={{ fontStyle:"italic", fontWeight:300 }}>hear from you.</em>
            </h1>
          </div>
        </section>

        <section className="section">
          <div className="container" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:64, alignItems:"start" }}>

            {/* Contact info */}
            <div>
              <div style={{ marginBottom:40 }}>
                <h2 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:28, fontWeight:500, color:"#1A1008", marginBottom:20 }}>Contact Details</h2>
                {[
                  { label:"EMAIL", val:"hello@kanka.com" },
                  { label:"PHONE", val:"+44 (0) 20 7123 4567" },
                  { label:"STUDIO",val:"14 Fashion Street, London E1 6PX, UK" },
                ].map(c => (
                  <div key={c.label} style={{ marginBottom:20 }}>
                    <p style={{ fontFamily:"Jost", fontSize:10, fontWeight:600, letterSpacing:"0.16em", color:"#C5A468", marginBottom:4 }}>{c.label}</p>
                    <p style={{ fontFamily:"Jost", fontSize:14, color:"#1A1008" }}>{c.val}</p>
                  </div>
                ))}
              </div>

              <div style={{ marginBottom:40 }}>
                <h3 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:22, fontWeight:500, color:"#1A1008", marginBottom:16 }}>Studio Hours</h3>
                {[["Monday – Friday","9:00 – 18:00"],["Saturday","10:00 – 16:00"],["Sunday","Closed"]].map(([d,h]) => (
                  <div key={d} style={{ display:"flex", justifyContent:"space-between", padding:"10px 0", borderBottom:"1px solid #EDE8E0" }}>
                    <span style={{ fontFamily:"Jost", fontSize:13, color:"#6B5744" }}>{d}</span>
                    <span style={{ fontFamily:"Jost", fontSize:13, fontWeight:500, color:"#1A1008" }}>{h}</span>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div style={{ borderRadius:12, overflow:"hidden", height:200, background:"#F2EDE7", display:"flex", alignItems:"center", justifyContent:"center", border:"1px solid #E8E0D5" }}>
                <div style={{ textAlign:"center" }}>
                  <div style={{ fontSize:32, marginBottom:8 }}>📍</div>
                  <p style={{ fontFamily:"Jost", fontSize:12, color:"#8C7B6E" }}>14 Fashion Street, London</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div>
              <h2 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:28, fontWeight:500, color:"#1A1008", marginBottom:24 }}>Send a Message</h2>

              {sent ? (
                <div style={{ background:"#EEF7EC", borderRadius:12, padding:"32px 28px", textAlign:"center" }}>
                  <div style={{ width:56, height:56, borderRadius:"50%", background:"#C5A468", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px" }}>
                    <IconCheck size={24} />
                  </div>
                  <h3 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:26, fontWeight:500, color:"#1A1008", marginBottom:10 }}>Message Sent</h3>
                  <p style={{ fontFamily:"Jost", fontSize:13, color:"#6B5744", lineHeight:1.7 }}>
                    Thank you, {form.name}. We typically respond within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display:"flex", flexDirection:"column", gap:20 }}>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
                    <div>
                      <label style={labelStyle}>YOUR NAME *</label>
                      <input value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))}
                        onFocus={()=>setFocused("name")} onBlur={()=>setFocused(null)}
                        placeholder="Full name" required style={inputStyle("name")} />
                    </div>
                    <div>
                      <label style={labelStyle}>EMAIL ADDRESS *</label>
                      <input type="email" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))}
                        onFocus={()=>setFocused("email")} onBlur={()=>setFocused(null)}
                        placeholder="hello@example.com" required style={inputStyle("email")} />
                    </div>
                  </div>
                  <div>
                    <label style={labelStyle}>SUBJECT</label>
                    <select value={form.subject} onChange={e=>setForm(f=>({...f,subject:e.target.value}))}
                      style={{ ...inputStyle("subject"), cursor:"pointer" }}>
                      {["General Enquiry","Order Support","Returns & Exchanges","Styling Advice","Press & Partnerships","Sustainability"].map(s=>(
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>MESSAGE *</label>
                    <textarea value={form.message} onChange={e=>setForm(f=>({...f,message:e.target.value}))}
                      onFocus={()=>setFocused("msg")} onBlur={()=>setFocused(null)}
                      placeholder="How can we help you today?" required rows={5}
                      style={{ ...inputStyle("msg"), resize:"vertical", lineHeight:1.65 }} />
                  </div>
                  <PrimaryBtn full>SEND MESSAGE <IconArrowRight size={15}/></PrimaryBtn>
                  <p style={{ fontFamily:"Jost", fontSize:11, color:"#B8A99A", textAlign:"center" }}>
                    We respond to all enquiries within 24 hours
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}

Object.assign(window, { AboutPage, ContactPage });
