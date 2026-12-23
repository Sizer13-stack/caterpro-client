'use client';
import toast from 'react-hot-toast';
import { api } from '@/lib/api';
export default function Contact() {
  async function send(e) {
    e.preventDefault(); const form = e.target;
    try { await api('/messages', { method: 'POST', body: Object.fromEntries(new FormData(form)) }); toast.success('Message sent'); form.reset(); }
    catch (err) { toast.error(err.message); }
  }
  return (<form onSubmit={send} className="mx-auto max-w-md space-y-3"><h1 className="text-3xl font-bold">Contact us</h1>
    <p>Catering businesses: register an account, then write to us to request manager access.</p>
    <input name="name" required minLength={2} placeholder="Name" className="input w-full" />
    <input name="email" type="email" required placeholder="Email" className="input w-full" />
    <textarea name="message" required minLength={10} maxLength={1000} placeholder="Message" className="textarea w-full" />
    <button className="btn btn-primary w-full">Send</button></form>);
}
