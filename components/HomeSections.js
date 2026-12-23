'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { api } from '@/lib/api';

const steps = [['🔍', 'Explore catering packages'], ['📝', 'Submit your event requirements'], ['✅', 'Get your booking confirmed'], ['🎉', 'Enjoy your event']];
const cats = [['💍', 'Wedding Catering'], ['💼', 'Corporate Catering'], ['🎂', 'Birthday Party Catering'], ['🌳', 'Outdoor Event Catering'], ['👪', 'Family Gathering Catering']];
const why = [['🤝', 'Verified Catering Partners'], ['🧺', 'Flexible Catering Packages'], ['🏷', 'Transparent Pricing'], ['📅', 'Easy Booking Management'], ['🔒', 'Secure Online Payments']];
function Section({ title, items }) {
  return (<motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
    <h2 className="mb-4 text-3xl font-bold">{title}</h2>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{items.map(([icon, text]) => <div key={text} className="rounded-box bg-base-200 p-5 text-center transition hover:-translate-y-1"><div className="text-4xl">{icon}</div><p className="mt-2 font-semibold">{text}</p></div>)}</div>
  </motion.section>);
}
export default function HomeSections() {
  const [reviews, setReviews] = useState([]);
  useEffect(() => { api('/reviews').then(setReviews).catch(() => {}); }, []);
  return (<>
    <Section title="How CaterPro works" items={steps} />
    <Section title="Popular catering categories" items={cats} />
    <Section title="Why choose CaterPro?" items={why} />
    {reviews.length > 0 && <section><h2 className="mb-4 text-3xl font-bold">What customers say</h2><div className="grid gap-4 md:grid-cols-3">{reviews.map((r) => <blockquote key={r._id} className="rounded-box bg-base-200 p-5"><p>{'★'.repeat(r.rating)}</p><p>{r.comment}</p><footer className="mt-2 font-semibold">{r.name} · {r.packageName}</footer></blockquote>)}</div></section>}
    <section className="rounded-box bg-primary p-8 text-center text-primary-content"><h2 className="text-3xl font-bold">Run a catering business?</h2><p className="my-3">List your packages and manage bookings in one place.</p><Link href="/contact" className="btn">Join CaterPro</Link></section>
  </>);
}
