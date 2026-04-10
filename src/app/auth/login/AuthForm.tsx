'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/index';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';

type Mode = 'signin' | 'signup' | 'magic';

export default function AuthForm() {
  const supabase = createClient();
  const [mode, setMode] = useState<Mode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (mode === 'magic') {
        const { error } = await supabase.auth.signInWithOtp({
          email,
          options: { emailRedirectTo: `${location.origin}/api/auth/callback` },
        });
        if (error) throw error;
        setSent(true);
        toast.success('Magic link sent! Check your email.');
      } else if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${location.origin}/api/auth/callback` },
        });
        if (error) throw error;
        toast.success('Account created! Check your email to confirm.');
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        window.location.href = '/';
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="text-center p-8 bg-ink-800 rounded-2xl border border-ink-700">
        <div className="text-4xl mb-4">📬</div>
        <h2 className="font-display font-bold text-ink-100 mb-2">Check your inbox</h2>
        <p className="text-ink-400 text-sm">
          We sent a magic link to <strong className="text-ink-200">{email}</strong>.
          Click the link to sign in.
        </p>
        <button onClick={() => setSent(false)} className="mt-4 text-volt text-sm hover:underline">
          Try a different email
        </button>
      </div>
    );
  }

  return (
    <div className="bg-ink-800 rounded-2xl border border-ink-700 p-6">
      {/* Mode tabs */}
      <div className="flex rounded-xl bg-ink-700 p-1 mb-6">
        {(['signin', 'signup', 'magic'] as const).map(m => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`flex-1 py-1.5 text-xs font-display font-semibold rounded-lg transition-all ${
              mode === m
                ? 'bg-ink-900 text-volt shadow-sm'
                : 'text-ink-400 hover:text-ink-200'
            }`}
          >
            {m === 'signin' ? 'Sign In' : m === 'signup' ? 'Sign Up' : '✨ Magic Link'}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Email */}
        <div>
          <label className="block text-xs font-mono text-ink-400 uppercase tracking-wider mb-1.5">
            Email
          </label>
          <div className="relative">
            <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-500" />
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              className="w-full pl-9 pr-4 py-2.5 bg-ink-700 border border-ink-600 focus:border-volt/60 rounded-xl text-sm text-ink-100 placeholder:text-ink-600 focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Password (not for magic link) */}
        {mode !== 'magic' && (
          <div>
            <label className="block text-xs font-mono text-ink-400 uppercase tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-500" />
              <input
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                minLength={6}
                placeholder="••••••••"
                className="w-full pl-9 pr-10 py-2.5 bg-ink-700 border border-ink-600 focus:border-volt/60 rounded-xl text-sm text-ink-100 placeholder:text-ink-600 focus:outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPw(v => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-500 hover:text-ink-300 transition-colors"
              >
                {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>
        )}

        <Button type="submit" variant="primary" size="md" loading={loading} className="w-full mt-2">
          {mode === 'signin'
            ? 'Sign In'
            : mode === 'signup'
            ? 'Create Account'
            : 'Send Magic Link'}
        </Button>
      </form>
    </div>
  );
}
