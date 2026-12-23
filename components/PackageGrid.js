'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import PackageCard from './PackageCard';

export default function PackageGrid({ filters }) {
  const [start] = useState({ search: '', category: '', min: '', max: '', sort: '', page: 1 });
  const [q, setQ] = useState(start);
  const [data, setData] = useState();
  const [cats, setCats] = useState([]);
  const [error, setError] = useState('');
  useEffect(() => { if (filters) api('/categories').then(setCats).catch(() => {}); }, [filters]);
  useEffect(() => {
    let live = true; setData(); setError('');
    const params = new URLSearchParams(Object.entries({ ...q, limit: filters ? 9 : 3 }).filter(([, v]) => v));
    const t = setTimeout(() => api(`/packages?${params}`).then((d) => live && setData(d)).catch((e) => live && setError(e.message)), 300);
    return () => { live = false; clearTimeout(t); };
  }, [q, filters]);
  const set = (key) => (e) => setQ({ ...q, [key]: e.target.value, page: 1 });
  return (<div className="space-y-6">
    {filters && <div className="grid gap-3 md:grid-cols-6">
      <input className="input w-full" placeholder="Search name" value={q.search} onChange={set('search')} />
      <select className="select w-full" value={q.category} onChange={set('category')}><option value="">All categories</option>{cats.map((c) => <option key={c._id}>{c.name}</option>)}</select>
      <input type="number" min="0" className="input w-full" placeholder="Min price" value={q.min} onChange={set('min')} />
      <input type="number" min="0" className="input w-full" placeholder="Max price" value={q.max} onChange={set('max')} />
      <select className="select w-full" value={q.sort} onChange={set('sort')}><option value="">Newest</option><option value="price_asc">Price: low to high</option><option value="price_desc">Price: high to low</option></select>
      <button className="btn" onClick={() => setQ(start)}>Clear</button>
    </div>}
    {error ? <p className="alert alert-error">{error}</p> : !data ? <span className="loading loading-spinner loading-lg" /> : !data.items.length ? <p>No packages found.</p> : <>
      {filters && <p>{data.total} packages</p>}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{data.items.map((p) => <PackageCard key={p._id} p={p} />)}</div>
      {filters && data.pages > 1 && <div className="join">{Array.from({ length: data.pages }, (_, i) => <button key={i} className={`btn join-item ${q.page === i + 1 ? 'btn-primary' : ''}`} onClick={() => setQ({ ...q, page: i + 1 })}>{i + 1}</button>)}</div>}
    </>}
  </div>);
}
