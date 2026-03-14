import React, { useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Mail, Loader2, CheckCircle2 } from 'lucide-react';

export const Auth: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: window.location.origin,
      },
    });

    if (error) {
      setError(error.message);
    } else {
      setSent(true);
    }
    setLoading(false);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center bg-text/5 rounded-custom border border-text/10">
        <div className="text-secondary mb-4">
          <CheckCircle2 size={48} />
        </div>
        <h2 className="text-2xl font-bold mb-2">Check your email</h2>
        <p className="text-text/60">
          We've sent a magic link to <span className="font-medium text-text">{email}</span>. 
          Click the link to sign in instantly.
        </p>
        <button 
          onClick={() => setSent(false)}
          className="mt-6 text-primary hover:underline font-medium"
        >
          Try another email
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto p-8 bg-background border border-text/10 shadow-xl rounded-custom">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2">Welcome Back</h2>
        <p className="text-text/60">Enter your email for a passwordless login</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1.5 opacity-70">Email Address</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text/30">
              <Mail size={18} />
            </div>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="block w-full pl-10 pr-4 py-3 bg-text/5 border border-text/10 rounded-custom focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
            />
          </div>
        </div>

        {error && (
          <p className="text-red-500 text-sm font-medium">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary text-white py-3 rounded-custom font-bold hover:shadow-lg hover:shadow-primary/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading ? <Loader2 className="animate-spin" size={20} /> : "Send Magic Link"}
        </button>
      </form>
      
      <p className="mt-6 text-center text-xs text-text/40">
        By signing in, you agree to our Terms of Service and Privacy Policy.
      </p>
    </div>
  );
};
