'use client';
import Link from 'next/link';
export default function Error({ reset }) { return <div className="space-y-3 text-center"><p>Something went wrong.</p><button className="btn" onClick={reset}>Try again</button> <Link className="btn btn-primary" href="/">Home</Link></div>; }
