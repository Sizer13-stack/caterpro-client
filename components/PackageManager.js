'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { api } from '@/lib/api';
import { useData, act } from '@/lib/use';

const dish = { name: '', description: '', category: 'Main Course', image: '' };
const blank = { name: '', description: '', category: '', image: '', pricePerPerson: '', minGuests: '', info: '', available: true, menu: [dish] };
const fields = [['name', 'Package name'], ['description', 'Description'], ['image', 'Image URL'], ['pricePerPerson', 'Price per person', 'number'], ['minGuests', 'Minimum guests', 'number'], ['info', 'Additional information']];
export default function PackageManager({ admin }) {
  const [search, setSearch] = useState('');
  const { data, state, load } = useData('/packages/mine');
  const cats = useData('/categories').data || [];
  const [f, setF] = useState();
  if (state) return state;
  const set = (k, v) => setF({ ...f, [k]: v });
  const setDish = (i, k, v) => set('menu', f.menu.map((m, j) => (j === i ? { ...m, [k]: v } : m)));
  async function save(e) {
    e.preventDefault();
    try {
      await api(f._id ? `/packages/${f._id}` : '/packages', { method: f._id ? 'PUT' : 'POST', secure: true, body: { ...f, images: (f.images || []).map((x) => x.trim()).filter(Boolean), pricePerPerson: Number(f.pricePerPerson), minGuests: Number(f.minGuests) } });
      toast.success('Saved'); setF(); load();
    } catch (err) { toast.error(err.message); }
  }
  if (f) return (<form onSubmit={save} className="space-y-3">
    {fields.map(([k, label, type]) => <input key={k} className="input w-full" type={type || 'text'} min={type && 1} required={k !== 'info'} placeholder={label} value={f[k] || ''} onChange={(e) => set(k, e.target.value)} />)}
    <select required className="select w-full" value={f.category} onChange={(e) => set('category', e.target.value)}><option value="">Category</option>{cats.map((c) => <option key={c._id}>{c.name}</option>)}</select>
    <label className="flex gap-2"><input type="checkbox" className="checkbox" checked={f.available} onChange={(e) => set('available', e.target.checked)} />Available</label>
    <textarea className="textarea w-full" placeholder="More image URLs, one per line" value={(f.images || []).join('\n')} onChange={(e) => setF({ ...f, images: e.target.value.split('\n') })} />
    <h3 className="font-bold">Menu items</h3>
    {f.menu.map((m, i) => <div key={i} className="grid gap-2 rounded-box bg-base-200 p-3 sm:grid-cols-2">
      {['name', 'description', 'category', 'image'].map((k) => <input key={k} className="input w-full" required={k !== 'image'} placeholder={k === 'image' ? 'Image URL (optional)' : `Item ${k}`} value={m[k] || ''} onChange={(e) => setDish(i, k, e.target.value)} />)}
      {f.menu.length > 1 && <button type="button" className="btn btn-sm" onClick={() => set('menu', f.menu.filter((_, j) => j !== i))}>Remove item</button>}</div>)}
    <div className="flex gap-2"><button type="button" className="btn" onClick={() => set('menu', [...f.menu, dish])}>Add item</button><button className="btn btn-primary">Save package</button><button type="button" className="btn btn-ghost" onClick={() => setF()}>Cancel</button></div>
  </form>);
  return (<>
    {!admin && <button className="btn btn-primary" onClick={() => setF(blank)}>New package</button>}
    <input className="input w-full" placeholder="Search name or category" value={search} onChange={(e) => setSearch(e.target.value)} />
    {!data.length && <p>No packages yet.</p>}
    {data.filter((p) => `${p.name} ${p.category}`.toLowerCase().includes(search.toLowerCase())).map((p) => <div key={p._id} className="flex flex-wrap items-center gap-2 rounded-box bg-base-200 p-3"><b className="flex-1">{p.name}</b><span>{p.pricePerPerson} BDT · {p.menu.length} items · {p.available ? 'Available' : 'Hidden'}</span>
      <button className="btn btn-sm" onClick={() => setF(p)}>Edit</button>
      <button className="btn btn-sm btn-error" onClick={() => confirm(`Delete ${p.name}?`) && act(`/packages/${p._id}`, 'DELETE', undefined, load)}>Delete</button></div>)}
  </>);
}
