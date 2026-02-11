'use client';

import { useEffect, useState } from 'react';
import { Layout } from '@/components/Layout';
import { api } from '@/lib/client-api';

type Supplier = { id: number; name: string; serviceType: string; price: string; balance: string };

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [form, setForm] = useState({ name: '', serviceType: '', contactInfo: '', price: 0 });
  const load = () => api<Supplier[]>('/api/suppliers').then(setSuppliers);

  useEffect(() => { load(); }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    await api('/api/suppliers', { method: 'POST', body: JSON.stringify(form) });
    setForm({ name: '', serviceType: '', contactInfo: '', price: 0 });
    load();
  };

  return (
    <Layout>
      <h1 className="mb-4 text-xl font-semibold">Suppliers</h1>
      <form className="mb-4 grid gap-2 sm:grid-cols-2" onSubmit={save}>
        <input className="rounded border p-2" placeholder="Name" value={form.name} onChange={(e)=>setForm((p)=>({...p,name:e.target.value}))} />
        <input className="rounded border p-2" placeholder="Service Type" value={form.serviceType} onChange={(e)=>setForm((p)=>({...p,serviceType:e.target.value}))} />
        <input className="rounded border p-2" placeholder="Contact Info" value={form.contactInfo} onChange={(e)=>setForm((p)=>({...p,contactInfo:e.target.value}))} />
        <input className="rounded border p-2" type="number" placeholder="Price" value={form.price} onChange={(e)=>setForm((p)=>({...p,price:Number(e.target.value)}))} />
        <button className="rounded bg-slate-900 px-3 py-2 text-white sm:col-span-2" type="submit">Add Supplier</button>
      </form>
      {suppliers.map((s)=><div className="mb-2 rounded border p-3" key={s.id}>{s.name} · {s.serviceType} · {s.price} MAD</div>)}
    </Layout>
  );
}
