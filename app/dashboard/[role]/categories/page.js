'use client';
import { useState } from 'react';
import { useData, act } from '@/lib/use';
export default function Categories() {
  const { data, state, load } = useData('/categories');
  const [edit, setEdit] = useState({});
  if (state) return state;
  const save = (e) => { e.preventDefault(); const body = Object.fromEntries(new FormData(e.target));
    act(edit._id ? `/categories/${edit._id}` : '/categories', edit._id ? 'PUT' : 'POST', body, () => { setEdit({}); e.target.reset(); load(); }); };
  return (<>
    <form key={edit._id || 'new'} onSubmit={save} className="grid gap-2 sm:grid-cols-4">
      {[['name', 2], ['description', 5], ['image', 8]].map(([k, n]) => <input key={k} name={k} type={k === 'image' ? 'url' : 'text'} required minLength={n} placeholder={k} defaultValue={edit[k]} className="input w-full" />)}
      <button className="btn btn-primary">{edit._id ? 'Update' : 'Add'}</button>
    </form>
    <div className="grid gap-3 sm:grid-cols-3">{data.map((c) => <div key={c._id} className="rounded-box bg-base-200 p-3">
      <img src={c.image} alt={c.name} className="h-32 w-full rounded-field object-cover" /><b>{c.name}</b><p>{c.description}</p>
      <button className="btn btn-sm" onClick={() => setEdit(c)}>Edit</button>
      <button className="btn btn-sm btn-error ml-2" onClick={() => confirm(`Delete ${c.name}?`) && act(`/categories/${c._id}`, 'DELETE', undefined, load)}>Delete</button></div>)}</div>
  </>);
}
