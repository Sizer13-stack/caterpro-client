'use client';
import { use, useEffect } from 'react';
import toast from 'react-hot-toast';
import { api } from '@/lib/api';
import { useData, act } from '@/lib/use';

export default function Booking({ params }) {
  const { id, role } = use(params);
  const { data: b, state, load } = useData(`/bookings/${id}`);
  useEffect(() => {
    if (!window.location.search.includes('session_id')) return;
    api(`/bookings/${id}/verify`, { method: 'POST', secure: true }).then(() => { toast.success('Payment successful'); load(); }).catch((e) => toast.error(e.message));
  }, [id, load]);
  if (state) return state;
  const pay = async () => { try { window.location.href = (await api(`/bookings/${id}/pay`, { method: 'POST', secure: true })).url; } catch (e) { toast.error(e.message); } };
  return (<div className="space-y-2">
    <h1 className="text-2xl font-bold">{b.package.name}</h1>
    <p>{b.eventType} on {b.eventDate.slice(0, 10)} at {b.location}</p>
    <p>{b.guests} guests × {b.package.pricePerPerson} = <b>{b.total} BDT</b></p>
    <p>Status: <b>{b.status}</b> · Payment: <b>{b.paymentStatus}</b></p><p>{b.notes}</p>{b.issue && <p className="alert">Issue ({b.issueStatus}): {b.issue}</p>}
    {role === 'admin' ? <div className="flex gap-2"><button className="btn btn-sm" onClick={() => act(`/bookings/${id}/moderate`, 'PATCH', { action: 'resolve' }, load)}>Resolve issue</button><button className="btn btn-sm btn-error" onClick={() => confirm('Cancel as fraudulent?') && act(`/bookings/${id}/moderate`, 'PATCH', { action: 'cancel' }, load)}>Cancel booking</button></div>
      : <form className="join" onSubmit={(e) => { e.preventDefault(); act(`/bookings/${id}/report`, 'POST', { issue: new FormData(e.target).get('issue') }, load); }}><input name="issue" required minLength={5} className="input join-item" placeholder="Report a problem" /><button className="btn join-item">Report</button></form>}
    <ul className="list-disc pl-5">{b.package.menu.map((m, i) => <li key={i}>{m.name} ({m.category}): {m.description}</li>)}</ul>
    {role === 'customer' && b.status === 'Completed' && b.paymentStatus !== 'Paid' && <button className="btn btn-primary" onClick={pay}>Pay {b.total} BDT</button>}
    {role === 'customer' && b.status === 'Completed' && <form className="flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.target); act(`/bookings/${id}/review`, 'POST', { rating: Number(f.get('rating')), comment: f.get('comment') }); }}>
      <select name="rating" className="select w-24">{[5, 4, 3, 2, 1].map((n) => <option key={n}>{n}</option>)}</select>
      <input name="comment" required minLength={5} maxLength={500} className="input flex-1" placeholder="Your review" /><button className="btn">Submit review</button></form>}
  </div>);
}
