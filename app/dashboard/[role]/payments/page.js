'use client';
import { use, useState } from 'react';
import { useData, act } from '@/lib/use';
export default function Payments({ params }) {
  const { role } = use(params);
  const [status, setStatus] = useState('');
  const [sel, setSel] = useState();
  const { data, state, load } = useData('/transactions');
  if (state) return state;
  if (!data.length) return <p>No payments yet.</p>;
  const rows = data.filter((t) => !status || t.status === status);
  return (<div className="space-y-3"><select className="select" value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All statuses</option>{['Pending', 'Paid', 'Failed', 'Refunded'].map((s) => <option key={s}>{s}</option>)}</select>
    {sel && <div className="rounded-box bg-base-200 p-3 break-all"><p>Transaction: {sel.transactionId}</p><p>Booking: {sel.bookingId}</p><p>Manager: {sel.managerId}</p><p>Date: {new Date(sel.createdAt).toLocaleString()}</p>{role === 'admin' && sel.status === 'Paid' && <button className="btn btn-sm btn-error" onClick={() => confirm('Refund this payment?') && act(`/transactions/${sel._id}/refund`, 'POST', undefined, () => { setSel(); load(); })}>Refund</button>}</div>}
    <div className="overflow-x-auto"><table className="table"><thead><tr><th>Transaction</th><th>Customer</th><th>Amount</th><th>Method</th><th>Status</th></tr></thead>
    <tbody>{rows.map((t) => <tr key={t._id} className="cursor-pointer" onClick={() => setSel(t)}><td className="max-w-48 truncate" title={t.transactionId}>{t.transactionId}</td><td>{t.customerName}</td><td>{t.amount}</td><td>{t.method}</td><td>{t.status}</td></tr>)}</tbody></table></div></div>);
}
