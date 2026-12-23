import Link from 'next/link';
export default function NotFound() { return <div className="text-center"><h1 className="text-5xl font-bold">404</h1><p className="my-4">This page is not on the menu.</p><Link href="/" className="btn btn-primary">Go home</Link></div>; }
