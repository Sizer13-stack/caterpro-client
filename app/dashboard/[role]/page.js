'use client';
import { use } from 'react';
import { useData } from '@/lib/use';
export default function Overview({ params }) {
  const { role } = use(params);
  const { data, state } = useData('/stats');
  const mine = useData(role !== 'customer' ? '/packages/mine' : '/categories');
  const users = useData(role === 'admin' ? '/users' : '/categories');
  if (state) return state;
  const count = (s) => data.byStatus.find((x) => x._id === s)?.n || 0;
  const max = Math.max(1, ...data.monthly.map((m) => m.sum));
  const people = (r) => users.data?.filter((u) => u.role === r).length || 0;
  const cards = [...(role === 'admin' ? [['Customers', people('customer')], ['Managers', people('manager')]] : []), ['Total bookings', data.total[0]?.n || 0], ['Pending', count('Pending')], ['Confirmed', count('Confirmed')], ['Completed', count('Completed')], ['Total paid (BDT)', data.revenue[0]?.sum || 0], ['Awaiting payment', data.awaitingPayment.length], ...(role !== 'customer' && mine.data ? [['Packages', mine.data.length]] : [])];
  return (<>
    <div className="grid gap-3 sm:grid-cols-3">{cards.map(([k, v]) => <div key={k} className="stat rounded-box bg-base-200"><div className="stat-title">{k}</div><div className="stat-value text-2xl">{v}</div></div>)}</div>
    <h2 className="text-xl font-bold">Monthly payments (by event month)</h2>
    {data.monthly.length ? data.monthly.map((m) => <div key={m._id} className="flex items-center gap-3"><span>{m._id}</span><progress className="progress progress-primary flex-1" value={m.sum} max={max} /><b>{m.sum}</b></div>) : <p>No payments yet.</p>}
    <h2 className="text-xl font-bold">Booking status</h2>
    {data.byStatus.map((x) => <div key={x._id} className="flex items-center gap-3"><span className="w-28">{x._id}</span><progress className="progress progress-secondary flex-1" value={x.n} max={data.total[0]?.n || 1} /><b>{x.n}</b></div>)}
    <h2 className="text-xl font-bold">Popular packages</h2>
    <ul>{data.popular.map((p) => <li key={p._id}>{p._id}: {p.n}</li>)}</ul>
  </>);
}
