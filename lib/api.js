import { authClient } from './auth-client';
export async function api(path, { body, method = 'GET', secure } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (secure) headers.Authorization = `Bearer ${(await authClient.token()).data?.token}`;
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api${path}`, { method, headers, body: body && JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}
