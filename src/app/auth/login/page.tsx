import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import AuthForm from './AuthForm';

export default async function LoginPage() {
  // Already signed in → redirect home
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) redirect('/');

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl font-black text-ink-50 mb-2">
            Welcome back
          </h1>
          <p className="text-ink-400">Sign in to your ProductStore account</p>
        </div>
        <AuthForm />
      </div>
    </div>
  );
}
