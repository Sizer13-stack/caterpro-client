'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useData, act } from '@/lib/use';

const next = { Confirmed: 'Preparation', Preparation: 'In Progress', 'In Progress': 'Completed' };
export default function BookingTable({ role, events }) {
  const { data, state, load } = useData('/bookings');
  const users = useData(role === 'admin' ? '/users' : '/categories').data || [];
  const [f, setF] = useState({ name: '', status: '', payment: '', date: '', manager: '' });
  if (state) return state;
  let rows = events ? data.filter((b) => !['Pending', 'Rejected', 'Cancelled'].includes(b.status)) : data;
  const managers = [...new Set(data.map((b) => b.managerId))];
  rows = rows.filter((b) => b.customerName.toLowerCase().includes(f.name.toLowerCase()) && (!f.status || b.status === f.status) && (!f.payment || b.paymentStatus === f.payment) && (!f.date || b.eventDate.startsWith(f.date)) && (!f.manager || b.managerId === f.manager));
  const select = (key, label, list) => <select className="select" value={f[key]} onChange={(e) => setF({ ...f, [key]: e.target.value })}><option value="">{label}</option>{list.map((v) => <option key={v}>{v}</option>)}</select>;
  const button = (b, status, label) => <button className="btn btn-xs" onClick={() => confirm(`${label}?`) && act(`/bookings/${b._id}/status`, 'PATCH', { status }, load)}>{label}</button>;
  return (<div className="space-y-3"><div className="flex flex-wrap gap-2">
    <input className="input" placeholder="Customer name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
    <input type="date" className="input" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} />
    {select('status', 'All statuses', ['Pending', 'Confirmed', 'Preparation', 'In Progress', 'Completed', 'Rejected', 'Cancelled'])}
    {select('payment', 'All payments', ['Pending', 'Paid', 'Refunded'])}
    {role === 'admin' && <select className="select" value={f.manager} onChange={(e) => setF({ ...f, manager: e.target.value })}><option value="">All managers</option>{managers.map((m) => <option key={m} value={m}>{users.find((u) => u._id === m)?.name || m}</option>)}</select>}
  </div>{!rows.length && <p>No bookings found.</p>}<div className="overflow-x-auto"><table className="table">
    <thead><tr><th>Package</th><th>Customer</th><th>Event</th><th>Guests</th><th>Total</th><th>Status</th><th>Payment</th><th /></tr></thead>
    <tbody>{rows.map((b) => <tr key={b._id}>
      <td>{b.package.name}</td><td>{b.customerName}</td><td>{b.eventType}, {b.eventDate.slice(0, 10)}<br />{b.location}</td><td>{b.guests}</td><td>{b.total}</td><td>{b.status}</td>
      <td>{b.status === 'Completed' && b.paymentStatus !== 'Paid' ? 'Awaiting Payment' : b.paymentStatus}</td>
      <td className="flex gap-1"><Link className="btn btn-xs" href={`/dashboard/${role}/bookings/${b._id}`}>View</Link>
        {role === 'manager' && b.status === 'Pending' && <>{button(b, 'Confirmed', 'Accept')}{button(b, 'Rejected', 'Reject')}</>}
        {role === 'manager' && next[b.status] && button(b, next[b.status], `Mark ${next[b.status]}`)}
        {role === 'customer' && b.status === 'Pending' && button(b, 'Cancelled', 'Cancel')}</td>
    </tr>)}</tbody></table></div></div>);
}
