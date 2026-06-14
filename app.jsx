// app.jsx — Root app: cart state, router, context providers
const { useState, useCallback } = React;
const {
  CartContext, AppContext,
  HomePage, ListingPage, DetailPage, CartPage, CheckoutPage, AboutPage, ContactPage,
  LoginPage, SignupPage, ForgotPasswordPage,
  AccountPage, OrdersPage, AddressesPage, ProfilePage,
} = window;

/* ─── Cart helpers ──────────────────────────────────────────────── */
function makeKey(item) {
  return `${item.id}__${item.color}__${item.size}`;
}

/* ─── App ───────────────────────────────────────────────────────── */
function App() {
  /* ── Routing ── */
  const [route, setRoute] = useState({ page: "home" });

  const navigate = useCallback((page, params = {}) => {
    setRoute({ page, ...params });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  /* ── Cart ── */
  const [cart, setCart] = useState([]);

  const addToCart = useCallback((item) => {
    const key = makeKey(item);
    setCart(prev => {
      const existing = prev.find(i => i.cartKey === key);
      if (existing) {
        return prev.map(i =>
          i.cartKey === key
            ? { ...i, quantity: Math.min(i.quantity + item.quantity, 10) }
            : i
        );
      }
      return [...prev, { ...item, cartKey: key }];
    });
  }, []);

  const removeFromCart = useCallback((cartKey) => {
    setCart(prev => prev.filter(i => i.cartKey !== cartKey));
  }, []);

  const updateQuantity = useCallback((cartKey, qty) => {
    if (qty < 1) { removeFromCart(cartKey); return; }
    setCart(prev => prev.map(i => i.cartKey === cartKey ? { ...i, quantity: Math.min(qty, 10) } : i));
  }, [removeFromCart]);

  const clearCart = useCallback(() => setCart([]), []);

  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  /* ── Contexts ── */
  const cartCtx = { cart, cartTotal, cartCount, addToCart, removeFromCart, updateQuantity, clearCart };
  const appCtx  = { route, navigate };

  /* ── Render current page ── */
  function renderPage() {
    /* Account routes require login — redirect to /login if not authenticated */
    const accountRoutes = ["account", "orders", "addresses", "profile"];
    if (accountRoutes.includes(route.page) && !window.auth?.current) {
      return <LoginPage />;
    }

    switch (route.page) {
      case "home":      return <HomePage />;
      case "listing":   return <ListingPage key={route.listFilter + (route.searchQuery||"")} />;
      case "detail":    return <DetailPage  key={route.productId} />;
      case "cart":      return <CartPage />;
      case "checkout":  return <CheckoutPage />;
      case "about":     return <AboutPage />;
      case "contact":   return <ContactPage />;
      case "login":     return <LoginPage />;
      case "signup":    return <SignupPage />;
      case "forgot":    return <ForgotPasswordPage />;
      case "account":   return <AccountPage />;
      case "orders":    return <OrdersPage />;
      case "addresses": return <AddressesPage />;
      case "profile":   return <ProfilePage />;
      default:          return <HomePage />;
    }
  }

  return (
    <CartContext.Provider value={cartCtx}>
      <AppContext.Provider value={appCtx}>
        {renderPage()}
      </AppContext.Provider>
    </CartContext.Provider>
  );
}

/* Load live products from Supabase, THEN mount React.
   Falls back to an empty product list if the DB is unreachable. */
function mountKanka() {
  const loader = document.getElementById("kanka-loader");
  if (loader) loader.remove();
  ReactDOM.createRoot(document.getElementById("root")).render(<App />);
}

window.loadKankaData()
  .then(mountKanka)
  .catch((err) => {
    console.error("[Kanka] DB load failed:", err.message);
    const status = document.getElementById("kanka-loader-status");
    if (status) {
      status.textContent = "Database unreachable. Loading site anyway…";
      status.style.color = "#C0392B";
    }
    setTimeout(mountKanka, 1200);
  });
