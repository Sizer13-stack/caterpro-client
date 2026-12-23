'use client';
import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { api } from './api';

export function useData(path) {
  const [data, setData] = useState();
  const [error, setError] = useState('');
  const load = useCallback(() => api(path, { secure: true }).then(setData).catch((e) => setError(e.message)), [path]);
  useEffect(() => { load(); }, [load]);
  const state = error ? <p className="alert alert-error">{error}</p> : !data ? <span className="loading loading-spinner loading-lg" /> : null;
  return { data, state, load };
}
export async function act(path, method, body, done) {
  try { await api(path, { method, body, secure: true }); toast.success('Done'); } catch (e) { toast.error(e.message); }
  done?.();
}
