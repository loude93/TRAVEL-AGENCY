'use client';

import { useEffect, useState } from 'react';
import { Layout } from '@/components/Layout';
import { api } from '@/lib/client-api';

type Client = { id: number; name: string; email?: string; phone?: string; address?: string; balance: string };

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' });

  const load = () => api<Client[]>('/api/clients').then(setClients);
  useEffect(() => { load(); }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    await api('/api/clients', { method: 'POST', body: JSON.stringify(form) });
    setForm({ name: '', email: '', phone: '', address: '' });
    load();
  };

  return (
    <Layout>
      <h1 className="mb-4 text-xl font-semibold">Clients</h1>
      <form className="mb-4 grid gap-2 sm:grid-cols-2" onSubmit={save}>
        {Object.entries(form).map(([k, v]) => (
          <input className="rounded border p-2" key={k} onChange={(e) => setForm((p) => ({ ...p, [k]: e.target.value }))} placeholder={k} value={v} />
        ))}
        <button className="rounded bg-slate-900 px-3 py-2 text-white sm:col-span-2" type="submit">Add Client</button>
      </form>
      <div className="space-y-2">
        {clients.map((c) => (
          <div className="rounded border p-3" key={c.id}>{c.name} · {c.email || 'n/a'} · Balance: {c.balance}</div>
        ))}
      </div>
    </Layout>
  );
}
