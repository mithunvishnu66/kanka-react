// listing.jsx — Product listing page with filters, sort, grid
const { useState, useEffect, useMemo } = React;
const { Navbar, Footer, ProductCard, SectionHeader, PrimaryBtn, useApp, IconX } = window;

/* ─── Filter Sidebar ─────────────────────────────────────────────── */
function FilterSidebar({ filters, setFilters, onClose, isMobile }) {
  const categories = window.CATEGORIES;
  const allColors  = [...new Set(window.PRODUCTS.flatMap(p => p.colors.map(c => c.name)))];
  const allSizes   = ["XS","S","M","L","XL","XXL"];

  function toggle(key, val) {
    setFilters(f => {
      const arr = f[key] || [];
      return { ...f, [key]: arr.includes(val) ? arr.filter(x => x!==val) : [...arr, val] };
    });
  }

  const labelStyle = { fontFamily:"Jost", fontSize:10, fontWeight:600, letterSpacing:"0.16em", color:"#1A1008", marginBottom:14, display:"block" };
  const sectionStyle = { marginBottom:28, paddingBottom:28, borderBottom:"1px solid #EDE8E0" };

  return (
    <div style={{ width: isMobile ? "100%" : 220, flexShrink:0 }}>
      {/* Header */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:28 }}>
        <span style={{ fontFamily:"Cormorant Garamond, serif", fontSize:20, fontWeight:500, color:"#1A1008" }}>Filter</span>
        <div style={{ display:"flex", gap:12, alignItems:"center" }}>
          {Object.values(filters).some(v => Array.isArray(v) ? v.length>0 : false) && (
            <button onClick={() => setFilters({ categories:[], colors:[], sizes:[], priceMax:1000 })}
              style={{ background:"none", border:"none", cursor:"pointer", fontFamily:"Jost", fontSize:11, color:"#C5A468", letterSpacing:"0.08em" }}>
              CLEAR ALL
            </button>
          )}
          {isMobile && <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer", lineHeight:0 }}><IconX size={20}/></button>}
        </div>
      </div>

      {/* Category */}
      <div style={sectionStyle}>
        <span style={labelStyle}>CATEGORY</span>
        {categories.map(c => (
          <button key={c.id} onClick={() => toggle("categories", c.id)}
            style={{
              display:"flex", justifyContent:"space-between", alignItems:"center",
              width:"100%", background:"none", border:"none", cursor:"pointer",
              fontFamily:"Jost", fontSize:13,
              color: filters.categories.includes(c.id) ? "#1A1008" : "#8C7B6E",
              fontWeight: filters.categories.includes(c.id) ? 600 : 400,
              padding:"6px 0", transition:"color 0.2s",
            }}>
            <span>{c.label}</span>
            <span style={{ fontSize:11, color:"#B8A99A" }}>{c.count}</span>
          </button>
        ))}
      </div>

      {/* Price */}
      <div style={sectionStyle}>
        <span style={labelStyle}>PRICE</span>
        <div style={{ marginBottom:10, display:"flex", justifyContent:"space-between" }}>
          <span style={{ fontFamily:"Jost", fontSize:12, color:"#8C7B6E" }}>$0</span>
          <span style={{ fontFamily:"Jost", fontSize:12, color:"#1A1008", fontWeight:500 }}>up to ${filters.priceMax}</span>
        </div>
        <input type="range" min={50} max={700} step={25}
          value={filters.priceMax}
          onChange={e => setFilters(f => ({ ...f, priceMax: +e.target.value }))}
          style={{ width:"100%" }}
        />
      </div>

      {/* Sizes */}
      <div style={sectionStyle}>
        <span style={labelStyle}>SIZE</span>
        <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
          {allSizes.map(sz => {
            const active = filters.sizes.includes(sz);
            return (
              <button key={sz} onClick={() => toggle("sizes", sz)} style={{
                width:42, height:34, border:`1.5px solid ${active?"#1A1008":"#E8E0D5"}`,
                background: active ? "#1A1008" : "transparent",
                color: active ? "#FAF9F7" : "#6B5744",
                fontFamily:"Jost", fontSize:11, fontWeight:500, cursor:"pointer",
                borderRadius:4, transition:"all 0.2s",
              }}>{sz}</button>
            );
          })}
        </div>
      </div>

      {/* Tags */}
      <div style={sectionStyle}>
        <span style={labelStyle}>AVAILABILITY</span>
        {["new","sale","bestseller"].map(tag => {
          const active = filters.tags && filters.tags.includes(tag);
          return (
            <button key={tag} onClick={() => toggle("tags", tag)}
              style={{
                display:"flex", alignItems:"center", gap:10,
                width:"100%", background:"none", border:"none", cursor:"pointer",
                fontFamily:"Jost", fontSize:13, color: active ? "#1A1008" : "#8C7B6E",
                fontWeight: active ? 600 : 400, padding:"6px 0",
              }}>
              <div style={{
                width:16, height:16, borderRadius:3,
                border:`1.5px solid ${active?"#1A1008":"#C4B8A8"}`,
                background: active ? "#1A1008" : "transparent",
                display:"flex", alignItems:"center", justifyContent:"center",
                flexShrink:0, transition:"all 0.2s",
              }}>
                {active && <svg width={9} height={9} viewBox="0 0 10 10" fill="none"><polyline points="1.5,5 4,8 9,2" stroke="#FAF9F7" strokeWidth="1.8" strokeLinecap="round"/></svg>}
              </div>
              {tag === "new" ? "New Arrivals" : tag === "sale" ? "On Sale" : "Best Sellers"}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Sort Bar ──────────────────────────────────────────────────── */
function SortBar({ sort, setSort, count, onOpenFilter }) {
  const opts = [
    { val:"featured",    label:"Featured"        },
    { val:"price-asc",  label:"Price: Low–High"  },
    { val:"price-desc", label:"Price: High–Low"  },
    { val:"rating",     label:"Top Rated"        },
    { val:"newest",     label:"Newest"           },
  ];
  return (
    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:28, flexWrap:"wrap", gap:12 }}>
      <p style={{ fontFamily:"Jost", fontSize:13, color:"#8C7B6E" }}>
        <strong style={{ color:"#1A1008", fontWeight:600 }}>{count}</strong> pieces
      </p>
      <div style={{ display:"flex", gap:12, alignItems:"center" }}>
        <button className="hide-desktop" onClick={onOpenFilter}
          style={{
            display:"none", background:"none",
            border:"1.5px solid #E8E0D5", fontFamily:"Jost", fontSize:12,
            fontWeight:500, letterSpacing:"0.1em", padding:"8px 18px",
            borderRadius:6, cursor:"pointer", color:"#1A1008",
          }}>
          FILTER
        </button>
        <select value={sort} onChange={e => setSort(e.target.value)}
          style={{
            fontFamily:"Jost", fontSize:12, color:"#1A1008",
            border:"1.5px solid #E8E0D5", background:"#FAF9F7",
            padding:"8px 14px", borderRadius:6, cursor:"pointer", outline:"none",
          }}>
          {opts.map(o => <option key={o.val} value={o.val}>{o.label}</option>)}
        </select>
      </div>
    </div>
  );
}

/* ─── ListingPage ───────────────────────────────────────────────── */
function ListingPage() {
  const { route } = useApp();
  const initFilter = route.listFilter || "all";
  const initSearch = route.searchQuery || "";

  const [filters, setFilters] = useState({
    categories: initFilter !== "all" && initFilter !== "collection" && initFilter !== "sale" && initFilter !== "new"
      ? [initFilter] : [],
    sizes: [],
    tags: initFilter === "sale" ? ["sale"] : initFilter === "new" ? ["new"] : [],
    priceMax: 700,
  });
  const [sort,       setSort]       = useState("featured");
  const [mobileFilters, setMobileFilters] = useState(false);
  const [search,     setSearch]     = useState(initSearch);

  const heading = initFilter === "sale" ? "Sale" : initFilter === "new" ? "New Arrivals" : "All Dresses";

  const filtered = useMemo(() => {
    let p = [...window.PRODUCTS];
    if (search) p = p.filter(x => x.name.toLowerCase().includes(search.toLowerCase()));
    if (filters.categories.length) p = p.filter(x => filters.categories.includes(x.category));
    if (filters.tags && filters.tags.length) p = p.filter(x => filters.tags.some(t => x.tags.includes(t)));
    p = p.filter(x => x.price <= filters.priceMax);
    if (sort === "price-asc")  p.sort((a,b) => a.price - b.price);
    if (sort === "price-desc") p.sort((a,b) => b.price - a.price);
    if (sort === "rating")     p.sort((a,b) => b.rating - a.rating);
    if (sort === "newest")     p.sort((a,b) => b.id - a.id);
    return p;
  }, [filters, sort, search]);

  return (
    <div className="page-enter">
      <Navbar />
      {/* Page header */}
      <div style={{ paddingTop:68, background:"#F7F3EE", borderBottom:"1px solid #EDE8E0" }}>
        <div className="container section-sm">
          <p style={{ fontFamily:"Jost", fontSize:11, fontWeight:600, letterSpacing:"0.18em", color:"#C5A468", marginBottom:8 }}>KANKA</p>
          <h1 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:"clamp(36px,5vw,60px)", fontWeight:500, color:"#1A1008", lineHeight:1.05 }}>{heading}</h1>
        </div>
      </div>

      <div className="container" style={{ padding:"40px 40px 80px" }}>
        {/* Search bar */}
        {search && (
          <div style={{ marginBottom:20, display:"flex", alignItems:"center", gap:10 }}>
            <p style={{ fontFamily:"Jost", fontSize:13, color:"#8C7B6E" }}>
              Showing results for: <strong style={{ color:"#1A1008" }}>"{search}"</strong>
            </p>
            <button onClick={() => setSearch("")} style={{ background:"none", border:"none", cursor:"pointer", lineHeight:0, color:"#B8A99A" }}>
              <IconX size={14}/>
            </button>
          </div>
        )}

        <div style={{ display:"flex", gap:48, alignItems:"flex-start" }}>
          {/* Sidebar — desktop */}
          <div className="hide-mobile">
            <FilterSidebar filters={filters} setFilters={setFilters} />
          </div>

          {/* Product grid */}
          <div style={{ flex:1, minWidth:0 }}>
            <SortBar sort={sort} setSort={setSort} count={filtered.length} onOpenFilter={() => setMobileFilters(true)} />
            {filtered.length === 0 ? (
              <div style={{ textAlign:"center", padding:"80px 0" }}>
                <p style={{ fontFamily:"Cormorant Garamond, serif", fontSize:28, color:"#B8A99A", marginBottom:16 }}>No pieces found</p>
                <PrimaryBtn onClick={() => setFilters({ categories:[], sizes:[], tags:[], priceMax:700 })} outline>Clear Filters</PrimaryBtn>
              </div>
            ) : (
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20 }}>
                {filtered.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {mobileFilters && (
        <div style={{ position:"fixed", inset:0, zIndex:1000, display:"flex" }}>
          <div style={{ position:"absolute", inset:0, background:"rgba(0,0,0,0.4)" }} onClick={() => setMobileFilters(false)} />
          <div style={{
            position:"relative", zIndex:1, marginLeft:"auto",
            width:"min(320px,90vw)", background:"#FAF9F7",
            padding:"28px", overflowY:"auto",
            animation:"slideDown 0.25s ease",
          }}>
            <FilterSidebar filters={filters} setFilters={setFilters} onClose={() => setMobileFilters(false)} isMobile />
            <PrimaryBtn full onClick={() => setMobileFilters(false)}>VIEW {filtered.length} RESULTS</PrimaryBtn>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

Object.assign(window, { ListingPage });
