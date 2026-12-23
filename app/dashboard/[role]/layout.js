'use client';
import { use, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { api } from '@/lib/api';
import { authClient } from '@/lib/auth-client';

const nav = { admin: ['', 'managers', 'customers', 'packages', 'categories', 'bookings', 'transactions'], customer: ['', 'packages', 'bookings', 'payments', 'profile'], manager: ['', 'packages', 'bookings', 'events', 'payments', 'profile'] };
export default function Layout({ children, params }) {
  const { role } = use(params);
  const router = useRouter();
  const { data, isPending } = authClient.useSession();
  const allowed = data?.user.role === role && nav[role];
  useEffect(() => { if (!isPending && !data) router.replace('/login'); }, [isPending, data, router]);
  useEffect(() => { if (data) api('/notifications', { secure: true }).then((l) => l.forEach((n) => toast(n.text, { id: n._id }))).catch(() => {}); }, [data?.user.id]);
  useEffect(() => { if (data && !allowed) router.replace('/unauthorized'); }, [data, allowed, router]);
  if (isPending || !data) return <span className="loading loading-spinner loading-lg" />;
  if (!allowed) return null;
  return (<div className="grid gap-6 md:grid-cols-[13rem_1fr]">
    <aside className="rounded-box bg-base-200 p-3"><p className="p-2 font-bold">{data.user.name}</p>
      <ul className="menu w-full capitalize">{nav[role].map((s) => <li key={s}><Link href={`/dashboard/${role}/${s}`}>{s || 'overview'}</Link></li>)}</ul></aside>
    <section className="min-w-0 space-y-4"><header className="flex items-center gap-3 border-b border-base-300 pb-3">{data.user.image && <img src={data.user.image} alt="" className="h-10 w-10 rounded-full object-cover" />}<h1 className="text-2xl font-bold capitalize">{role} dashboard</h1></header>{children}</section>
  </div>);
}
