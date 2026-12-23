'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';

const links = [['/', 'Home'], ['/packages', 'Catering Services'], ['/about', 'About Us'], ['/contact', 'Contact']];
export default function Navbar() {
  const router = useRouter();
  const { data, isPending } = authClient.useSession();
  const user = data?.user;
  const items = links.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>);
  return (<header className="navbar sticky top-0 z-20 border-b border-base-300 bg-base-100 px-4">
    <div className="navbar-start">
      <div className="dropdown md:hidden"><button className="btn btn-ghost" aria-label="Menu">☰</button>
        <ul className="menu dropdown-content w-52 rounded-box bg-base-200">{items}</ul></div>
      <Link href="/" className="font-serif text-2xl font-bold text-primary">🍽 CaterPro</Link>
    </div>
    <ul className="navbar-center menu menu-horizontal hidden md:flex">{items}</ul>
    <div className="navbar-end gap-2">
      {isPending ? <span className="loading loading-spinner" /> : user ? (
        <div className="dropdown dropdown-end">
          <button className="btn btn-circle overflow-hidden" aria-label="Account">{user.image ? <img src={user.image} alt="" className="h-full w-full object-cover" /> : user.name[0]}</button>
          <ul className="menu dropdown-content w-48 rounded-box bg-base-200">
            <li><Link href={`/dashboard/${user.role}`}>Dashboard</Link></li>
            <li><button onClick={async () => { await authClient.signOut(); router.push('/'); }}>Logout</button></li>
          </ul></div>
      ) : (<><Link href="/login" className="btn btn-ghost btn-sm">Login</Link><Link href="/register" className="btn btn-primary btn-sm">Register</Link></>)}
    </div>
  </header>);
}
