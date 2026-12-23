import Link from 'next/link';
export default function Footer() {
  return (<footer className="bg-primary px-6 py-10 text-primary-content"><div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-4">
    <div><h3 className="text-xl font-bold">CaterPro</h3><p>Catering for weddings, offices and family gatherings.</p></div>
    <nav className="flex flex-col gap-1"><Link href="/packages">Services</Link><Link href="/about">About Us</Link><Link href="/contact">Contact</Link></nav>
    <div><p>hello@caterpro.example</p><p>Dhaka, Bangladesh</p><p className="flex gap-3"><a href="https://facebook.com">Facebook</a><a href="https://x.com" aria-label="X">𝕏</a></p></div>
    <div><p>Newsletter</p><div className="join"><input className="input join-item text-base-content" placeholder="Email" /><button className="btn join-item">Join</button></div></div>
  </div><p className="mt-8 text-center text-sm">© 2026 CaterPro</p></footer>);
}
