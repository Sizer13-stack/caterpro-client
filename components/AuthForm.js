'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { authClient } from '@/lib/auth-client';

export default function AuthForm({ register }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    if (register && !/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(f.password)) return toast.error('Use 8+ characters with a letter and a number');
    if (!f.image) delete f.image;
    setBusy(true);
    const { error } = register ? await authClient.signUp.email(f) : await authClient.signIn.email(f);
    setBusy(false);
    if (error) return toast.error(error.message || 'Could not sign in');
    toast.success('Welcome'); router.push('/');
  }
  return (<form onSubmit={submit} className="mx-auto max-w-sm space-y-3">
    <h1 className="text-3xl font-bold">{register ? 'Create account' : 'Login'}</h1>
    {register && <><input name="name" required minLength={2} placeholder="Name" className="input w-full" /><input name="image" type="url" placeholder="Profile image URL (optional)" className="input w-full" /></>}
    <input name="email" type="email" required placeholder="Email" className="input w-full" />
    <input name="password" type="password" required placeholder="Password" className="input w-full" />
    <button disabled={busy} className="btn btn-primary w-full">{busy ? 'Please wait…' : register ? 'Register' : 'Login'}</button>
    <button type="button" className="btn w-full" onClick={() => authClient.signIn.social({ provider: 'google', callbackURL: '/' })}>Continue with Google</button>
    <Link className="link" href={register ? '/login' : '/register'}>{register ? 'Have an account? Login' : 'New here? Register'}</Link>
  </form>);
}
