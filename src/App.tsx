import React, { useEffect, useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { ShoppingCart, User, Lock, ArrowRight, Zap, Shield, Globe, LogOut, CheckCircle2, XCircle } from 'lucide-react';
import { Auth } from './components/Auth';
import { ProtectedRoute, useAuth } from './components/AuthGuard';
import { supabase } from './lib/supabaseClient';
import { handleCheckout } from './lib/stripe';
import { AeoHeader } from './components/AeoHeader';

// --- Shared Components ---
const Navbar = () => {
  const { session, signOut } = useAuth();
  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-text/10" aria-label="Main Navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        <Link to="/" className="flex items-center gap-2" aria-label="TYcodes Home">
          <div className="bg-primary p-1.5 rounded-custom text-white"><Zap size={20} /></div>
          <span className="text-xl font-bold tracking-tight">TYcodes <span className="text-primary">Tier 3</span></span>
        </Link>
        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-text/5 rounded-full relative" aria-label="Open Cart">
            <ShoppingCart size={22} /><span className="absolute top-1 right-1 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
          </button>
          {session ? (
            <div className="flex items-center gap-4">
              <Link to="/account" className="flex items-center gap-2 bg-text/5 px-4 py-2 rounded-custom hover:bg-text/10 transition-colors font-medium"><User size={18} /><span>Account</span></Link>
              <button onClick={signOut} className="text-text/40 hover:text-red-500 transition-colors" title="Sign Out"><LogOut size={20} /></button>
            </div>
          ) : (
            <Link to="/login" className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-custom hover:opacity-90 transition-opacity font-medium"><Lock size={18} /><span>Login</span></Link>
          )}
        </div>
      </div>
    </nav>
  );
};

// --- Pages ---
const Home = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from('products').select('*').eq('active', true)
      .then(({ data }) => {
        setProducts(data || []);
        setLoading(false);
      });
  }, []);

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "TYcodes Growth Engine",
    "url": window.location.origin,
    "logo": `${window.location.origin}/logo.png`,
    "description": "High-performance Zero-Tax E-commerce infrastructure."
  };

  return (
    <>
      <AeoHeader 
        title="High Performance E-commerce" 
        description="The Zero-Tax Growth Engine for modern e-commerce. Built with Vite, Supabase, and Stripe."
        jsonLd={[orgSchema]}
      />
      <header className="relative pt-20 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            The <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Zero-Tax</span> Growth Engine
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-text/60 mb-10">A high-performance e-commerce template built for speed, ownership, and AI-readiness. Skip the Shopify tax and own your data.</p>
          <div className="flex justify-center gap-4">
            <button className="bg-primary text-white px-8 py-4 rounded-custom text-lg font-bold flex items-center gap-2 hover:shadow-lg hover:shadow-primary/20 transition-all">Start Building <ArrowRight size={20} /></button>
          </div>
        </div>
      </header>

      <section className="py-24 max-w-7xl mx-auto px-4" aria-labelledby="catalog-heading">
        <h2 id="catalog-heading" className="text-3xl font-bold mb-12">Product Catalog</h2>
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map(i => <div key={i} className="animate-pulse bg-text/5 aspect-square rounded-custom" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.length > 0 ? products.map((product) => (
              <article key={product.id} className="group p-4 bg-text/5 rounded-custom hover:bg-text/10 transition-colors border border-transparent hover:border-primary/20">
                <div className="aspect-square bg-text/10 rounded-custom mb-4 overflow-hidden flex items-center justify-center">
                  <Zap size={48} className="text-primary/20" />
                </div>
                <h3 className="font-bold mb-1">{product.name}</h3>
                <p className="text-text/60 text-sm mb-4 line-clamp-2">{product.description}</p>
                <div className="flex justify-between items-center">
                  <p className="text-primary font-bold">${(product.amount / 100).toFixed(2)}</p>
                  <button onClick={() => handleCheckout(product.price_id)} className="bg-primary text-white p-2 rounded-custom hover:opacity-90 transition-all font-bold" aria-label={`Buy ${product.name}`}>
                    <ShoppingCart size={18} />
                  </button>
                </div>
              </article>
            )) : (
              <div className="col-span-full text-center py-20 opacity-50 italic">No products found. Add some to your 'products' table in Supabase!</div>
            )}
          </div>
        )}
      </section>
    </>
  );
};

const SuccessPage = () => (
  <section className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
    <AeoHeader title="Great News! Order Confirmed" description="Thank you for your purchase from TYcodes." />
    <CheckCircle2 size={64} className="text-secondary mb-6" />
    <h1 className="text-4xl font-bold mb-4">Payment Successful!</h1>
    <p className="text-text/60 mb-8 max-w-md">Your order has been confirmed. You will receive an email confirmation shortly.</p>
    <Link to="/account" className="bg-primary text-white px-8 py-3 rounded-custom font-bold hover:shadow-lg transition-all">Go to Account</Link>
  </section>
);

const CancelPage = () => (
  <section className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
    <AeoHeader title="Order Cancelled" description="Your checkout session has been cancelled." />
    <XCircle size={64} className="text-red-500 mb-6" />
    <h1 className="text-4xl font-bold mb-4">Payment Cancelled</h1>
    <p className="text-text/60 mb-8">No worries, your cart is still safe. You can try again whenever you're ready.</p>
    <Link to="/" className="text-primary font-bold hover:underline">Return to Shop</Link>
  </section>
);

const LoginPage = () => (
  <section className="min-h-[80vh] flex items-center justify-center">
    <AeoHeader title="Login" description="Sign in to your TYcodes account." />
    <Auth />
  </section>
);

const AccountPage = () => {
  const { session } = useAuth();
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <AeoHeader title="My Account" description="Manage your profile and orders." />
      <h1 className="text-4xl font-bold mb-8">My Account</h1>
      <div className="bg-text/5 border border-text/10 rounded-custom p-8">
        <p className="text-sm font-medium opacity-50">Email: {session?.user?.email}</p>
        <p className="text-sm font-mono opacity-60">ID: {session?.user?.id}</p>
      </div>
    </section>
  );
};

function App() {
  return (
    <div className="min-h-screen bg-background text-text font-sans transition-colors duration-300">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/account" element={<ProtectedRoute><AccountPage /></ProtectedRoute>} />
          <Route path="/success" element={<SuccessPage />} />
          <Route path="/cancel" element={<CancelPage />} />
        </Routes>
      </main>
      <footer className="bg-text/5 border-t border-text/10 py-12 text-center" aria-label="Site Footer">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center gap-2 mb-4 opacity-50 grayscale">
            <Zap size={20} />
            <span className="font-bold">TYcodes</span>
          </div>
          <p className="text-sm text-text/40">© 2026 TYcodes. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
