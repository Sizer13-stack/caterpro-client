'use client';
import { useState } from 'react';
import { api } from '@/lib/api';
export default function Chat() {
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState([{ text: 'Tell me your event type, guest count, budget and food preferences.' }]);
  const [busy, setBusy] = useState(false);
  async function send(e) {
    e.preventDefault();
    const form = e.target, text = new FormData(form).get('q');
    form.reset(); setBusy(true); setLog((l) => [...l, { text, me: true }]);
    try { const { reply } = await api('/assistant', { method: 'POST', body: { message: text } }); setLog((l) => [...l, { text: reply }]); }
    catch (err) { setLog((l) => [...l, { text: err.message }]); }
    setBusy(false);
  }
  return (<div className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-2">
    {open && <div className="w-80 max-w-[90vw] rounded-box border border-base-300 bg-base-100 p-3 shadow-xl">
      <b>CaterPro Assistant</b>
      <div className="h-72 overflow-y-auto">{log.map((m, i) => <div key={i} className={`chat ${m.me ? 'chat-end' : 'chat-start'}`}><div className="chat-bubble whitespace-pre-wrap">{m.text}</div></div>)}{busy && <span className="loading loading-dots" />}</div>
      <form onSubmit={send} className="join w-full"><input name="q" required minLength={2} maxLength={1000} className="input join-item w-full" placeholder="Ask a question" /><button disabled={busy} className="btn btn-primary join-item">Send</button></form>
    </div>}
    <button className="btn btn-primary" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Ask CaterPro'}</button>
  </div>);
}
