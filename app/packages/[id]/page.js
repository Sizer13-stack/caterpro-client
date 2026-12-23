'use client';
import { use, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { api } from '@/lib/api';
import { authClient } from '@/lib/auth-client';

export default function Details({ params }) {
  const { id } = use(params);
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [p, setP] = useState();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [guests, setGuests] = useState('');
  useEffect(() => { api(`/packages/${id}`).then(setP).catch((e) => setError(e.message)); }, [id]);
  if (error) return <p className="alert alert-error">{error}</p>;
  if (!p) return <span className="loading loading-spinner loading-lg" />;
  async function book(e) {
    e.preventDefault();
    if (!session) return router.push('/login');
    setBusy(true);
    const f = Object.fromEntries(new FormData(e.target));
    try {
      await api('/bookings', { method: 'POST', secure: true, body: { ...f, guests: Number(f.guests), packageId: id } });
      toast.success('Booking request sent'); e.target.reset(); setGuests('');
    } catch (err) { toast.error(err.message); }
    setBusy(false);
  }
  return (<div className="grid gap-8 lg:grid-cols-3">
    <div className="space-y-4 lg:col-span-2">
      <img src={p.image} alt={p.name} className="h-72 w-full rounded-box object-cover" />
      <div className="flex gap-2 overflow-x-auto">{p.images?.map((src) => <img key={src} src={src} alt={p.name} className="h-24 w-32 rounded-field object-cover" />)}</div>
      <h1 className="text-3xl font-bold">{p.name}</h1><p>{p.description}</p>
      <p>{p.category} · <b>{p.pricePerPerson} BDT</b> per person · minimum {p.minGuests} · by {p.business.name}</p>
      <p>{p.info}</p><h2 className="text-2xl font-bold">Menu</h2>
      <ul className="grid gap-3 sm:grid-cols-2">{p.menu.map((m, i) => <li key={i} className="rounded-box bg-base-200 p-4">
        {m.image && <img src={m.image} alt={m.name} className="mb-2 h-32 w-full rounded-field object-cover" />}<b>{m.name}</b> <span className="badge">{m.category}</span><p>{m.description}</p></li>)}</ul>
    </div>
    <form onSubmit={book} className="h-fit space-y-3 rounded-box bg-base-200 p-5">
      <h2 className="text-xl font-bold">Book This Package</h2>
      <input name="eventType" required minLength={2} className="input w-full" placeholder="Event type" />
      <input name="eventDate" type="date" required className="input w-full" />
      <input name="location" required minLength={5} className="input w-full" placeholder="Location" />
      <input name="guests" type="number" required min={p.minGuests} value={guests} onChange={(e) => setGuests(e.target.value)} className="input w-full" placeholder="Guests" />
      <textarea name="notes" className="textarea w-full" placeholder="Special requirements" />
      <p>Estimated total: <b>{(Number(guests) || 0) * p.pricePerPerson} BDT</b></p>
      <button disabled={busy} className="btn btn-primary w-full">{busy ? 'Sending…' : session ? 'Request booking' : 'Login to book'}</button>
    </form>
  </div>);
}
