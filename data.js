// data.js — Data layer for Kanka
// Static collections, testimonials, instagram stay here.
// PRODUCTS and CATEGORIES are loaded from Supabase at runtime.

/* ─── SUPABASE CONFIG ───────────────────────────────────────────────── */
const SUPABASE_URL = "https://eyjpkpvhnepcwuttvynt.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV5anBrcHZobmVwY3d1dHR2eW50Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEwNjEzODMsImV4cCI6MjA5NjYzNzM4M30.dRWtS897sZYLyJH8hNYp4H97r1le4lHJ1AJRFV93tPI";

/* ─── STATIC: COLLECTIONS ───────────────────────────────────────────── */
window.COLLECTIONS = [
  { id:1, title:"Evening Elegance", subtitle:"Dressed for the night",
    image:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=1000&auto=format&fit=crop&q=80",
    cta:"Shop Evening", filter:"maxi" },
  { id:2, title:"Daywear Edit", subtitle:"Effortless all day",
    image:"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=1000&auto=format&fit=crop&q=80",
    cta:"Shop Daywear", filter:"midi" },
  { id:3, title:"Resort Capsule", subtitle:"Sun, sea & style",
    image:"https://images.unsplash.com/photo-1483985988-d65a12952491?w=800&h=1000&auto=format&fit=crop&q=80",
    cta:"Shop Resort", filter:"maxi" },
];

/* ─── STATIC: TESTIMONIALS ──────────────────────────────────────────── */
window.TESTIMONIALS = [
  { id:1, name:"Isabelle Laurent", location:"Paris, France", rating:5,
    text:"The silk midi dress is absolutely breathtaking. The quality surpassed every expectation — it drapes beautifully and the finish is impeccable. I wore it to a gallery opening and received compliments all evening.",
    avatar:"IL", product:"Silk Charmeuse Midi Dress" },
  { id:2, name:"Sophia Chen", location:"New York, USA", rating:5,
    text:"I've been searching for the perfect wrap dress and this is it. The linen is substantial yet breathable, the fit is incredibly flattering, and the craftsmanship is evident in every detail. Worth every penny.",
    avatar:"SC", product:"Linen Wrap Dress" },
  { id:3, name:"Amara Okonkwo", location:"London, UK", rating:5,
    text:"Kanka has elevated my wardrobe completely. The velvet gown is a masterpiece — the color depth, the weight of the fabric, the way it moves. I felt like I was wearing art.",
    avatar:"AO", product:"Velvet Evening Gown" },
  { id:4, name:"Elena Marchetti", location:"Milan, Italy", rating:5,
    text:"As someone who works in fashion, I am very particular about quality. Kanka delivers on every level. The cashmere knit is extraordinarily soft and the construction is absolutely flawless.",
    avatar:"EM", product:"Cashmere Knit Mini" },
];

/* ─── STATIC: INSTAGRAM ─────────────────────────────────────────────── */
window.INSTAGRAM_PHOTOS = [
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&h=500&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&h=500&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=500&h=500&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1483985988-d65a12952491?w=500&h=500&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1525450824786-227cbef70703?w=500&h=500&auto=format&fit=crop&q=80",
];

/* ─── DYNAMIC: PRODUCTS & CATEGORIES (filled by loadKankaData) ──────── */
window.PRODUCTS = [];
window.CATEGORIES = [];

/* ─── SUPABASE LOADER ───────────────────────────────────────────────── */
window.loadKankaData = async function loadKankaData() {
  const query =
      "select=id,slug,name,description,details,price,original_price,"
    + "category,tags,rating,review_count,is_active,"
    + "product_images(url,sort_order),"
    + "product_colors(name,hex,sort_order),"
    + "product_variants(color,size,stock,sku)"
    + "&is_active=eq.true&order=created_at.asc";

  const res = await fetch(`${SUPABASE_URL}/rest/v1/products?${query}`, {
    headers: {
      apikey:        SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} — ${await res.text()}`);
  const rows = await res.json();
  if (!Array.isArray(rows) || rows.length === 0) throw new Error("No products in database");

  const sizeOrder = ["XS","S","M","L","XL","XXL"];

  window.PRODUCTS = rows.map((p, idx) => {
    const images = (p.product_images || [])
      .slice().sort((a,b) => a.sort_order - b.sort_order)
      .map(i => i.url);
    const colors = (p.product_colors || [])
      .slice().sort((a,b) => a.sort_order - b.sort_order)
      .map(c => ({ name: c.name, hex: c.hex }));
    const sizes  = [...new Set((p.product_variants || []).map(v => v.size))]
      .sort((a,b) => sizeOrder.indexOf(a) - sizeOrder.indexOf(b));

    const stockMap = {};
    (p.product_variants || []).forEach(v => {
      stockMap[`${v.color}__${v.size}`] = v.stock;
    });

    return {
      id:            idx + 1,                  // numeric id (1..N) — keeps existing routing working
      uuid:          p.id,                     // real DB UUID (use for orders, cart sync later)
      slug:          p.slug,
      name:          p.name,
      price:         parseFloat(p.price),
      originalPrice: p.original_price ? parseFloat(p.original_price) : null,
      category:      p.category,
      tags:          p.tags || [],
      rating:        parseFloat(p.rating) || 0,
      reviewCount:   p.review_count || 0,
      description:   p.description || "",
      details:       p.details || [],
      images:        images.length ? images : ["https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&h=1000&auto=format&fit=crop&q=80"],
      colors:        colors.length ? colors : [{ name:"Default", hex:"#cccccc" }],
      sizes:         sizes.length  ? sizes  : ["M"],
      stockMap,
    };
  });

  /* Build CATEGORIES dynamically from live data */
  const counts = { all: window.PRODUCTS.length };
  window.PRODUCTS.forEach(p => { counts[p.category] = (counts[p.category] || 0) + 1; });
  window.CATEGORIES = [
    { id:"all",  label:"All Dresses", count: counts.all  || 0 },
    { id:"mini", label:"Mini",        count: counts.mini || 0 },
    { id:"midi", label:"Midi",        count: counts.midi || 0 },
    { id:"maxi", label:"Maxi",        count: counts.maxi || 0 },
  ];

  console.log(`[Kanka] ✓ Loaded ${window.PRODUCTS.length} products from Supabase`);
  return true;
};

/* ─── AUTHENTICATION HELPERS ────────────────────────────────────────── */
/* These use Supabase Auth REST API directly (no library).
   Session token is stored in localStorage so users stay logged in. */

const AUTH_KEY = "kanka_session";

function _getSession() {
  try { return JSON.parse(localStorage.getItem(AUTH_KEY) || "null"); }
  catch { return null; }
}
function _saveSession(s) {
  if (s) localStorage.setItem(AUTH_KEY, JSON.stringify(s));
  else localStorage.removeItem(AUTH_KEY);
}

window.auth = {
  /* Current logged-in user (or null) */
  current: _getSession(),

  /* Sign up new user — auto-creates customer profile via DB trigger */
  async signup(email, password, fullName) {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        email, password,
        data: { full_name: fullName },
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.msg || data.error_description || "Sign-up failed");
    if (data.access_token) {
      const session = {
        access_token: data.access_token,
        refresh_token: data.refresh_token,
        user: data.user,
      };
      _saveSession(session);
      this.current = session;
    }
    return data;
  },

  /* Login with email + password */
  async login(email, password) {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error_description || data.msg || "Login failed");
    const session = {
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      user: data.user,
    };
    _saveSession(session);
    this.current = session;
    return session;
  },

  /* Logout — clear stored session */
  async logout() {
    const s = this.current;
    if (s?.access_token) {
      try {
        await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
          method: "POST",
          headers: {
            apikey: SUPABASE_KEY,
            Authorization: `Bearer ${s.access_token}`,
          },
        });
      } catch {}
    }
    _saveSession(null);
    this.current = null;
  },

  /* Send password reset email */
  async resetPassword(email) {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/recover`, {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.msg || "Could not send reset email");
    }
    return true;
  },

  /* Get logged-in user's customer profile from DB */
  async getProfile() {
    if (!this.current) return null;
    const res = await fetch(`${SUPABASE_URL}/rest/v1/customers?id=eq.${this.current.user.id}&select=*`, {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${this.current.access_token}`,
      },
    });
    const rows = await res.json();
    return Array.isArray(rows) ? rows[0] : null;
  },

  /* Update profile (full_name, phone, marketing_consent) */
  async updateProfile(updates) {
    if (!this.current) throw new Error("Not logged in");
    const res = await fetch(`${SUPABASE_URL}/rest/v1/customers?id=eq.${this.current.user.id}`, {
      method: "PATCH",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${this.current.access_token}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify(updates),
    });
    if (!res.ok) throw new Error("Failed to update profile");
    return (await res.json())[0];
  },

  /* Get user's orders */
  async getOrders() {
    if (!this.current) return [];
    const q = "select=*,order_items(*)&order=created_at.desc";
    const res = await fetch(`${SUPABASE_URL}/rest/v1/orders?${q}`, {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${this.current.access_token}`,
      },
    });
    if (!res.ok) return [];
    return await res.json();
  },

  /* Get user's saved addresses */
  async getAddresses() {
    if (!this.current) return [];
    const res = await fetch(`${SUPABASE_URL}/rest/v1/addresses?select=*&order=is_default.desc,created_at.desc`, {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${this.current.access_token}`,
      },
    });
    if (!res.ok) return [];
    return await res.json();
  },

  /* Save a new address */
  async addAddress(addr) {
    if (!this.current) throw new Error("Not logged in");
    const body = { ...addr, customer_id: this.current.user.id };
    const res = await fetch(`${SUPABASE_URL}/rest/v1/addresses`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${this.current.access_token}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error("Could not save address");
    return (await res.json())[0];
  },

  /* Delete an address */
  async deleteAddress(id) {
    if (!this.current) throw new Error("Not logged in");
    const res = await fetch(`${SUPABASE_URL}/rest/v1/addresses?id=eq.${id}`, {
      method: "DELETE",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${this.current.access_token}`,
      },
    });
    if (!res.ok) throw new Error("Could not delete address");
    return true;
  },
};
