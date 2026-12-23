'use client';
import { use } from 'react';
import { act, useData } from '@/lib/use';
export default function Profile({ params }) {
  const { role } = use(params);
  const fields = ['name', 'image', 'phone', 'address', ...(role === 'manager' ? ['businessName', 'businessDescription', 'businessImage'] : [])];
  const { data, state } = useData('/profile');
  if (state) return state;
  const save = (e) => { e.preventDefault(); act('/profile', 'PATCH', Object.fromEntries([...new FormData(e.target)].filter(([, v]) => v))); };
  return (<form onSubmit={save} className="max-w-md space-y-3"><p>{data.email}</p>
    {fields.map((k) => <input key={k} name={k} type={/image/i.test(k) ? 'url' : 'text'} className="input w-full" placeholder={k} defaultValue={data[k]} minLength={k === 'name' ? 2 : undefined} pattern={k === 'phone' ? '[0-9+ -]{7,20}' : undefined} />)}
    <button className="btn btn-primary">Update</button></form>);
}
