"use client";
import React, { useState, useEffect, createContext, useContext } from 'react';
import { 
  ShoppingCart, Plus, Minus, Trash2, Menu, X, Star, 
  Store, CheckCircle, User, ArrowRight, LogOut, 
  Package, Heart, Search, ChevronLeft, Zap, Shield, Battery
} from 'lucide-react';

const PRODUCTS = [
  {
    id: 'p1',
    name: 'AeroSync Pro ANC',
    tagline: 'Silence the world. Amplify your sound.',
    price: 349.00,
    description: 'Experience pure auditory bliss with our next-generation Active Noise Cancellation. The AeroSync Pro adapts to your environment in real-time, delivering studio-quality sound whether you are on a flight or in a bustling cafe.',
    category: 'Audio',
    rating: 4.9,
    reviews: 1248,
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=1000',
    images: [
      'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: ['40mm Beryllium Drivers', '45h Battery Life', 'Bluetooth 5.3', 'Spatial Audio'],
    featured: true,
  },
  {
    id: 'p2',
    name: 'Nova 75% Mechanical',
    tagline: 'Precision meets aesthetics.',
    price: 189.50,
    description: 'Crafted from aerospace-grade aluminum, the Nova 75% offers a sublime typing experience. Featuring hot-swappable tactile switches, per-key RGB, and a sound-dampening silicone pad.',
    category: 'Peripherals',
    rating: 4.8,
    reviews: 892,
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=800'],
    specs: ['Gasket Mount', 'Hot-swappable PCB', 'PBT Keycaps', 'VIA Compatible'],
  },
  {
    id: 'p3',
    name: 'Lumina Desk Lamp',
    tagline: 'Shed light on brilliance.',
    price: 120.00,
    description: 'An ultra-minimalist LED desk lamp that automatically adjusts color temperature based on the time of day to reduce eye strain and improve focus.',
    category: 'Workspace',
    rating: 4.7,
    reviews: 456,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=800'],
    specs: ['Auto-dimming', 'Qi Wireless Base', 'CRI 95+', 'Smart Home Sync'],
  },
  {
    id: 'p4',
    name: 'Quantum Smartwatch',
    tagline: 'Your life, on your wrist.',
    price: 299.99,
    description: 'Track your health with medical-grade sensors. The Quantum features an always-on edge-to-edge OLED display wrapped in a titanium chassis.',
    category: 'Wearables',
    rating: 4.9,
    reviews: 3102,
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=800'],
    specs: ['ECG Monitor', 'Sapphire Glass', '14-day Battery', '10ATM Water Resistance'],
    featured: true,
  },
  {
    id: 'p5',
    name: 'ErgoForm Chair V2',
    tagline: 'Posture perfected.',
    price: 850.00,
    description: 'Designed by biomechanic experts, the ErgoForm V2 dynamically adapts to your micromovements, providing continuous support for marathon work sessions.',
    category: 'Workspace',
    rating: 4.6,
    reviews: 112,
    image: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=800'],
    specs: ['Dynamic Lumbar', 'Breathable Mesh', '4D Armrests', 'Weight-activated Tilt'],
  }
];

const MOCK_USER = {
  name: 'Alex Mercer',
  email: 'alex@example.com',
  orders: [
    { id: 'ORD-8921', date: '2026-08-01', total: 189.50, status: 'Delivered' },
    { id: 'ORD-9014', date: '2026-08-10', total: 349.00, status: 'Processing' }
  ]
};

const AppContext = createContext();

export function AppProvider({ children }) {
  // Navigation State
  const [currentView, setCurrentView] = useState('login'); // login, store, product, cart, dashboard
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // User State
  const [user, setUser] = useState(null);
  
  // Cart State
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart = localStorage.getItem('premium-pwa-cart');
    if (savedCart) setCart(JSON.parse(savedCart));
    
    const savedUser = localStorage.getItem('premium-pwa-user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentView('store');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('premium-pwa-cart', JSON.stringify(cart));
  }, [cart]);

  const login = (email, password) => {
    // Mock login
    setUser(MOCK_USER);
    localStorage.setItem('premium-pwa-user', JSON.stringify(MOCK_USER));
    setCurrentView('store');
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('premium-pwa-user');
    setCurrentView('login');
  };

  const navigateTo = (view, product = null) => {
    if (view === 'product') setSelectedProduct(product);
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cart Functions
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, change) => {
    setCart((prev) => prev.map(item => {
      if (item.id === productId) {
        const newQuantity = Math.max(1, item.quantity + change);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));
  };

  const getCartTotal = () => cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const getCartCount = () => cart.reduce((count, item) => count + item.quantity, 0);
  const clearCart = () => setCart([]);

  return (
    <AppContext.Provider value={{
      currentView, navigateTo, selectedProduct,
      user, login, logout,
      cart, addToCart, removeFromCart, updateQuantity, getCartTotal, getCartCount, clearCart
    }}>
      {children}
    </AppContext.Provider>
  );
}

const useAppContext = () => useContext(AppContext);

// Reusable Premium UI Components - LIGHT THEME UPDATES
const GlassCard = ({ children, className = '', onClick }) => (
  <div 
    onClick={onClick}
    className={`bg-white/40 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] ${className}`}
  >
    {children}
  </div>
);

const NeonButton = ({ children, onClick, primary = false, className = '', icon: Icon, disabled = false }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`relative group overflow-hidden rounded-2xl px-6 py-3 font-semibold transition-all duration-300 flex items-center justify-center gap-2
      ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
      ${primary 
        ? 'bg-rose-500 text-white hover:bg-rose-400 hover:shadow-[0_8px_25px_rgba(244,63,94,0.3)]' 
        : 'bg-white/50 text-slate-700 hover:bg-white/70 border border-slate-200/50 hover:shadow-md'}
      ${className}
    `}
  >
    <span className="relative z-10 flex items-center gap-2">
      {children}
      {Icon && <Icon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
    </span>
  </button>
);

const LoginView = () => {
  const { login } = useAppContext();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Abstract Background Elements - Light Theme */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
         <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-rose-200 rounded-full mix-blend-multiply filter blur-[80px] opacity-70 animate-blob" />
         <div className="absolute top-[20%] right-[-10%] w-96 h-96 bg-fuchsia-200 rounded-full mix-blend-multiply filter blur-[80px] opacity-70 animate-blob animation-delay-2000" />
         <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-amber-200 rounded-full mix-blend-multiply filter blur-[80px] opacity-70 animate-blob animation-delay-4000" />
      </div>

      <GlassCard className="w-full max-w-md p-8 relative z-10 animate-fade-in-up">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-rose-400 to-fuchsia-500 mb-4 shadow-lg shadow-rose-500/20">
            <Store className="text-white w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Nexus Store</h1>
          <p className="text-slate-500 mt-2">Enter the next generation of commerce.</p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); login(email, password); }} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Email</label>
            <input 
              type="email" required
              className="w-full bg-white/50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:bg-white transition-all shadow-inner"
              placeholder="alex@example.com"
              value={email} onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Password</label>
            <input 
              type="password" required
              className="w-full bg-white/50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:bg-white transition-all shadow-inner"
              placeholder="••••••••"
              value={password} onChange={e => setPassword(e.target.value)}
            />
          </div>
          
          <NeonButton primary className="w-full mt-6" icon={ArrowRight}>
            Sign In
          </NeonButton>
        </form>
      </GlassCard>
    </div>
  );
};

const DashboardView = () => {
  const { user, logout, navigateTo } = useAppContext();

  return (
    <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto animate-fade-in relative z-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
        <div>
          <h1 className="text-4xl font-bold text-slate-800 mb-2">Welcome back, {user.name.split(' ')[0]}</h1>
          <p className="text-slate-500">Manage your orders and preferences here.</p>
        </div>
        <NeonButton onClick={logout} className="!py-2 !px-4" icon={LogOut}>
          Sign Out
        </NeonButton>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <GlassCard className="p-6 h-fit">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-rose-400 to-amber-400 flex items-center justify-center text-xl font-bold text-white shadow-md">
              {user.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-xl font-semibold text-slate-800">{user.name}</h2>
              <p className="text-slate-500">{user.email}</p>
            </div>
          </div>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/40 transition-colors text-slate-600 font-medium">
              <span className="flex items-center gap-3"><User className="w-5 h-5 text-rose-400" /> Edit Profile</span>
              <ChevronLeft className="w-5 h-5 rotate-180 opacity-40" />
            </button>
            <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/40 transition-colors text-slate-600 font-medium">
              <span className="flex items-center gap-3"><Shield className="w-5 h-5 text-rose-400" /> Security</span>
              <ChevronLeft className="w-5 h-5 rotate-180 opacity-40" />
            </button>
          </div>
        </GlassCard>

        {/* Order History */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Package className="w-6 h-6 text-rose-500" /> Recent Orders
          </h2>
          {user.orders.map(order => (
            <GlassCard key={order.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <p className="text-sm text-rose-500 font-bold mb-1">{order.id}</p>
                  <p className="text-slate-700 font-semibold">Ordered on {new Date(order.date).toLocaleDateString()}</p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-2xl font-bold text-slate-800 mb-1">${order.total.toFixed(2)}</p>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border
                    ${order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-600 border-emerald-200' : 'bg-amber-100 text-amber-600 border-amber-200'}
                  `}>
                    {order.status}
                  </span>
                </div>
              </div>
            </GlassCard>
          ))}
          <NeonButton onClick={() => navigateTo('store')} className="w-full">
            Continue Shopping
          </NeonButton>
        </div>
      </div>
    </div>
  );
};

const ProductDetailsView = () => {
  const { selectedProduct, navigateTo, addToCart } = useAppContext();
  
  if (!selectedProduct) return null;

  return (
    <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto animate-fade-in relative z-10">
      <button 
        onClick={() => navigateTo('store')}
        className="flex items-center gap-2 text-slate-500 hover:text-rose-500 font-medium mb-8 transition-colors bg-white/30 backdrop-blur-md px-4 py-2 rounded-full w-fit"
      >
        <ChevronLeft className="w-5 h-5" /> Back to Store
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div className="space-y-4">
          <GlassCard className="aspect-square rounded-[2rem] overflow-hidden relative group p-2 border-white/80">
            <div className="w-full h-full rounded-[1.5rem] overflow-hidden bg-slate-50">
                <img 
                src={selectedProduct.image} 
                alt={selectedProduct.name}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </GlassCard>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="inline-flex px-4 py-1.5 rounded-full bg-rose-100 text-rose-600 text-sm font-bold w-fit mb-6 tracking-wide shadow-sm">
            {selectedProduct.category}
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-3 tracking-tight">
            {selectedProduct.name}
          </h1>
          <p className="text-xl text-rose-500 font-semibold mb-6">{selectedProduct.tagline}</p>
          
          <div className="flex items-center gap-4 mb-8 text-slate-500 font-medium">
            <div className="flex items-center text-amber-500 bg-amber-50 px-2 py-1 rounded-md">
              <Star className="w-5 h-5 fill-current" />
              <span className="ml-1 font-bold text-amber-700">{selectedProduct.rating}</span>
            </div>
            <span className="text-slate-300">•</span>
            <span className="underline decoration-slate-300 underline-offset-4 hover:text-slate-700 cursor-pointer">{selectedProduct.reviews} Reviews</span>
          </div>

          <p className="text-slate-600 text-lg mb-8 leading-relaxed font-medium">
            {selectedProduct.description}
          </p>

          {/* Specs Grid */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            {selectedProduct.specs.map((spec, i) => (
              <GlassCard key={i} className="flex items-center gap-3 p-4 !bg-white/50 border-white/60">
                <div className="p-2 rounded-full bg-white shadow-sm">
                    {i % 2 === 0 ? <Zap className="w-5 h-5 text-amber-500" /> : <Battery className="w-5 h-5 text-rose-400" />}
                </div>
                <span className="text-sm font-semibold text-slate-700">{spec}</span>
              </GlassCard>
            ))}
          </div>

          <div className="mt-auto pt-8 border-t border-slate-200/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="text-4xl font-extrabold text-slate-800">
              ${selectedProduct.price.toFixed(2)}
            </div>
            <NeonButton primary onClick={() => addToCart(selectedProduct)} className="w-full sm:flex-1 sm:max-w-xs text-lg py-4 shadow-lg shadow-rose-500/20">
              Add to Cart
            </NeonButton>
          </div>
        </div>
      </div>
    </div>
  );
};

const CartView = () => {
  const { cart, navigateTo, removeFromCart, updateQuantity, getCartTotal, clearCart } = useAppContext();
  const [checkingOut, setCheckingOut] = useState(false);

  const handleCheckout = () => {
    setCheckingOut(true);
    setTimeout(() => {
      clearCart();
      setCheckingOut(false);
    }, 2000);
  };

  return (
    <div className="pt-24 pb-12 px-4 max-w-5xl mx-auto animate-fade-in relative z-10">
      <h1 className="text-4xl font-extrabold text-slate-800 mb-8 flex items-center gap-3">
        <ShoppingCart className="w-8 h-8 text-rose-500" /> Checkout
      </h1>

      {cart.length === 0 ? (
        <GlassCard className="p-16 text-center flex flex-col items-center justify-center">
          <div className="w-24 h-24 bg-white/60 rounded-3xl flex items-center justify-center mb-6 shadow-sm">
            <Package className="w-12 h-12 text-slate-400" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Your cart is empty</h2>
          <p className="text-slate-500 mb-8 max-w-md mx-auto font-medium">Looks like you haven't added anything to your cart yet. Discover our latest innovative products.</p>
          <NeonButton primary onClick={() => navigateTo('store')}>Browse Store</NeonButton>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map(item => (
              <GlassCard key={item.id} className="p-4 flex gap-6 items-center">
                <div className="w-28 h-28 shrink-0 rounded-2xl overflow-hidden bg-slate-50 p-1 border border-slate-100">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-xl" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-800 mb-1">{item.name}</h3>
                  <p className="text-rose-500 font-bold">${item.price.toFixed(2)}</p>
                </div>
                <div className="flex flex-col items-end gap-4">
                  <button onClick={() => removeFromCart(item.id)} className="text-slate-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <div className="flex items-center gap-3 bg-white/60 rounded-xl p-1 shadow-inner border border-slate-200">
                    <button onClick={() => updateQuantity(item.id, -1)} className="p-1.5 hover:bg-white rounded-lg text-slate-500 transition-colors"><Minus className="w-4 h-4"/></button>
                    <span className="w-6 text-center text-slate-800 font-bold">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="p-1.5 hover:bg-white rounded-lg text-slate-500 transition-colors"><Plus className="w-4 h-4"/></button>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <GlassCard className="p-8 sticky top-24 border-white/80">
              <h3 className="text-xl font-extrabold text-slate-800 mb-6">Order Summary</h3>
              <div className="space-y-4 text-slate-600 font-medium mb-6">
                <div className="flex justify-between"><span>Subtotal</span><span className="font-semibold text-slate-800">${getCartTotal().toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span className="text-emerald-500 font-bold bg-emerald-50 px-2 py-0.5 rounded">Free</span></div>
                <div className="flex justify-between"><span>Tax (8%)</span><span className="font-semibold text-slate-800">${(getCartTotal() * 0.08).toFixed(2)}</span></div>
                <div className="border-t border-slate-200 pt-6 mt-6 flex justify-between text-xl font-extrabold text-slate-800">
                  <span>Total</span>
                  <span className="text-rose-500">${(getCartTotal() * 1.08).toFixed(2)}</span>
                </div>
              </div>
              <NeonButton 
                primary 
                className="w-full py-4 text-lg shadow-lg shadow-rose-500/20" 
                onClick={handleCheckout}
                disabled={checkingOut}
              >
                {checkingOut ? (
                  <span className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing
                  </span>
                ) : 'Complete Purchase'}
              </NeonButton>
            </GlassCard>
          </div>
        </div>
      )}
    </div>
  );
};

const StoreView = () => {
  const { navigateTo, addToCart } = useAppContext();
  const featured = PRODUCTS.find(p => p.featured);
  const regular = PRODUCTS.filter(p => !p.featured);

  return (
    <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto animate-fade-in relative z-10">
      {/* Hero / Featured Bento Box */}
      <section className="mb-20">
        <GlassCard 
          className="overflow-hidden group cursor-pointer relative !border-white/80 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500"
          onClick={() => navigateTo('product', featured)}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 min-h-[500px]">
            <div className="p-12 lg:p-16 flex flex-col justify-center relative z-10 order-2 md:order-1 bg-white/30 backdrop-blur-sm">
              <span className="inline-block px-5 py-2 bg-gradient-to-r from-rose-400 to-amber-400 rounded-full text-white text-sm font-bold tracking-widest mb-8 w-fit uppercase shadow-md">
                Editor's Choice
              </span>
              <h1 className="text-5xl lg:text-7xl font-black text-slate-800 mb-6 tracking-tight leading-tight drop-shadow-sm">
                {featured.name}
              </h1>
              <p className="text-xl text-slate-600 mb-10 max-w-md font-medium leading-relaxed">
                {featured.tagline}
              </p>
              <div className="mt-auto">
                <NeonButton primary className="w-fit text-lg py-4 px-8 shadow-xl shadow-rose-500/20">Discover Now</NeonButton>
              </div>
            </div>
            <div className="relative order-1 md:order-2 h-72 md:h-auto overflow-hidden bg-slate-100">
              <img 
                src={featured.image} 
                alt={featured.name}
                className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 mix-blend-multiply"
              />
              {/* Soft overlay gradient for featured image */}
               <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent pointer-events-none" />
            </div>
          </div>
        </GlassCard>
      </section>

      {/* Product Grid */}
      <section>
        <div className="flex items-center justify-between mb-10 px-2">
          <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">Curated Collection</h2>
          <div className="flex gap-3">
            <button className="w-12 h-12 rounded-full bg-white/60 border border-white/80 shadow-sm flex items-center justify-center text-slate-600 hover:bg-white transition-all hover:shadow-md"><ChevronLeft className="w-6 h-6"/></button>
            <button className="w-12 h-12 rounded-full bg-white/60 border border-white/80 shadow-sm flex items-center justify-center text-slate-600 hover:bg-white transition-all hover:shadow-md"><ChevronLeft className="w-6 h-6 rotate-180"/></button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regular.map(product => (
            <GlassCard key={product.id} className="flex flex-col group hover:-translate-y-2 transition-all duration-500 hover:shadow-xl hover:shadow-rose-100/50">
              <div 
                className="relative aspect-[4/3] overflow-hidden rounded-t-[1.5rem] cursor-pointer bg-slate-50 p-2"
                onClick={() => navigateTo('product', product)}
              >
                <div className="w-full h-full rounded-2xl overflow-hidden relative">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 mix-blend-multiply" />
                    <div className="absolute top-4 left-4 px-4 py-1.5 bg-white/80 backdrop-blur-md rounded-full text-xs font-bold text-slate-700 shadow-sm">
                    {product.category}
                    </div>
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow bg-white/40 rounded-b-3xl">
                <div className="flex justify-between items-start mb-3">
                  <h3 
                    className="text-xl font-extrabold text-slate-800 cursor-pointer hover:text-rose-500 transition-colors leading-tight"
                    onClick={() => navigateTo('product', product)}
                  >
                    {product.name}
                  </h3>
                  <span className="text-xl font-black text-rose-500">${product.price}</span>
                </div>
                <p className="text-slate-600 text-sm mb-8 line-clamp-2 font-medium">{product.description}</p>
                <button 
                  onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                  className="mt-auto w-full py-4 rounded-2xl bg-white hover:bg-rose-500 hover:text-white border border-slate-200 text-slate-700 font-bold transition-all duration-300 flex items-center justify-center gap-2 group/btn shadow-sm hover:shadow-md"
                >
                  <ShoppingCart className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                  Add to Cart
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  );
};

const Navbar = () => {
  const { currentView, navigateTo, getCartCount, user } = useAppContext();
  
  if (currentView === 'login') return null;

  return (
    <nav className="fixed top-6 inset-x-4 md:inset-x-auto md:w-full md:max-w-4xl md:left-1/2 md:-translate-x-1/2 z-50 animate-fade-in-down">
      <GlassCard className="px-6 py-3 flex items-center justify-between !rounded-[2rem] border-white/80 shadow-lg shadow-slate-200/50 bg-white/60">
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => navigateTo('store')}
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-400 to-amber-400 flex items-center justify-center shadow-md group-hover:shadow-rose-400/40 transition-all duration-300 group-hover:scale-105">
            <Store className="w-5 h-5 text-white" />
          </div>
          <span className="font-black text-slate-800 tracking-wider hidden sm:block text-lg">NEXUS</span>
        </div>

        <div className="flex items-center gap-2 bg-white/50 rounded-full p-1.5 border border-slate-200 shadow-inner">
          <button 
            onClick={() => navigateTo('store')}
            className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${currentView === 'store' || currentView === 'product' ? 'bg-white text-rose-500 shadow-sm' : 'text-slate-500 hover:text-slate-800 hover:bg-white/50'}`}
          >
            Store
          </button>
          <button 
            onClick={() => navigateTo('dashboard')}
            className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${currentView === 'dashboard' ? 'bg-white text-rose-500 shadow-sm' : 'text-slate-500 hover:text-slate-800 hover:bg-white/50'}`}
          >
            Dashboard
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigateTo('cart')}
            className={`relative p-3 rounded-2xl transition-all ${currentView === 'cart' ? 'bg-rose-100 text-rose-600 shadow-sm' : 'bg-white/50 text-slate-600 hover:bg-white hover:shadow-sm'}`}
          >
            <ShoppingCart className="w-5 h-5" />
            {getCartCount() > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-[11px] font-black rounded-full flex items-center justify-center shadow-md shadow-rose-500/40">
                {getCartCount()}
              </span>
            )}
          </button>
        </div>
      </GlassCard>
    </nav>
  );
};

function AppContent() {
  const { currentView } = useAppContext();
  const [installPrompt, setInstallPrompt] = useState(null);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') setInstallPrompt(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-rose-200 selection:text-rose-900 overflow-x-hidden relative">
      
      {/* Animated Light Theme Background */}
      {currentView !== 'login' && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-slate-50/50">
            <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-rose-200/50 mix-blend-multiply blur-[120px] animate-blob" />
            <div className="absolute top-[40%] -right-[10%] w-[50%] h-[60%] rounded-full bg-amber-100/50 mix-blend-multiply blur-[120px] animate-blob animation-delay-2000" />
            <div className="absolute -bottom-[20%] left-[20%] w-[50%] h-[50%] rounded-full bg-fuchsia-200/40 mix-blend-multiply blur-[120px] animate-blob animation-delay-4000" />
        </div>
      )}

      <Navbar />

      <main className="relative z-10 min-h-screen flex flex-col">
        {installPrompt && currentView !== 'login' && (
          <div className="bg-gradient-to-r from-rose-500 to-amber-500 text-white px-4 py-3 text-center text-sm font-bold flex items-center justify-center gap-4 shadow-md relative z-50">
            <span>Install Nexus App for a native experience.</span>
            <button onClick={handleInstall} className="px-4 py-1.5 bg-white/20 hover:bg-white/30 rounded-full transition-colors backdrop-blur-md border border-white/30">Install</button>
          </div>
        )}

        <div className="flex-grow">
          {currentView === 'login' && <LoginView />}
          {currentView === 'store' && <StoreView />}
          {currentView === 'product' && <ProductDetailsView />}
          {currentView === 'cart' && <CartView />}
          {currentView === 'dashboard' && <DashboardView />}
        </div>

        {currentView !== 'login' && (
          <footer className="mt-auto py-12 border-t border-slate-200/60 bg-white/30 backdrop-blur-lg relative z-10">
            <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm font-medium">
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-xl bg-slate-200 flex items-center justify-center">
                    <Store className="w-4 h-4 text-slate-600" /> 
                </div>
                <span className="font-black tracking-widest text-slate-700 text-lg">NEXUS</span>
              </div>
              <p>© 2026 Nexus Storefront. Designed with precision.</p>
            </div>
          </footer>
        )}
      </main>

      {/* Custom Styles for Animations & Layout Updates */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-fade-in-up { animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-fade-in-down { animation: fadeInDown 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-fade-in { animation: fadeIn 0.4s ease-out forwards; }
        .animate-blob { animation: blob 12s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}} />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}