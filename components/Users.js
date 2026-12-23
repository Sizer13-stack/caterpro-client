'use client';
import { useState } from 'react';
import { useData, act } from '@/lib/use';

export default function Users({ role }) {
  const { data, state, load } = useData('/users');
  const packages = useData('/packages/mine').data || [];
  const bookings = useData('/bookings').data || [];
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState('');
  if (state) return state;
  const rows = data.filter((u) => (u.role || 'customer') === role && `${u.name} ${u.email}`.toLowerCase().includes(search.toLowerCase()));
  const change = (u, body, label) => confirm(`${label}: ${u.name}?`) && act(`/users/${u._id}`, 'PATCH', body, load);
  return (<>
    <input className="input w-full" placeholder="Search by name or email" value={search} onChange={(e) => setSearch(e.target.value)} />
    {role === 'manager' && <p>To add a manager, promote a registered user from Customers.</p>}
    {!rows.length && <p>No users found.</p>}
    {rows.map((u) => <div key={u._id} className="rounded-box bg-base-200 p-3">
      <div className="flex flex-wrap items-center gap-2"><span className="flex-1"><b>{u.name}</b> · {u.email} {u.active === false && <span className="badge badge-error">Inactive</span>}</span>
        <button className="btn btn-sm" onClick={() => setOpen(open === u._id ? '' : u._id)}>Details</button>
        {role === 'customer' ? <>
          <button className="btn btn-sm" onClick={() => change(u, { role: 'manager' }, 'Make manager')}>Make manager</button>
          <button className="btn btn-sm" onClick={() => change(u, { role: 'admin' }, 'Make admin')}>Make admin</button></>
          : <button className="btn btn-sm" onClick={() => change(u, { active: u.active === false }, u.active === false ? 'Activate' : 'Deactivate')}>{u.active === false ? 'Activate' : 'Deactivate'}</button>}
      </div>
      {open === u._id && <div className="mt-2 text-sm"><p>Phone: {u.phone || 'Not set'} · Address: {u.address || 'Not set'}</p>
        {role === 'manager' && <><p>Business: {u.businessName || 'Not set'}</p><p>Packages: {packages.filter((p) => p.managerId === u._id).map((p) => p.name).join(', ') || 'None'}</p></>}
        <p>Bookings: {bookings.filter((b) => b[`${role}Id`] === u._id).length}</p></div>}
    </div>)}
  </>);
}
