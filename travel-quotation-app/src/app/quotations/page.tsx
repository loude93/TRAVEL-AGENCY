'use client';

import { useEffect, useMemo, useState } from 'react';
import { Layout } from '@/components/Layout';
import { api } from '@/lib/client-api';

type Client = { id: number; name: string };
type Item = { serviceType: string; description: string; unitPrice: number; quantity: number; supplierCost: number };
type Quotation = { id: number; status: string; totalAmount: string; margin: string; vatAmount: string; client: Client };

export default function QuotationsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [clientId, setClientId] = useState<number>(0);
  const [items, setItems] = useState<Item[]>([{ serviceType: 'Flight', description: 'Round-trip', unitPrice: 0, quantity: 1, supplierCost: 0 }]);

  const totals = useMemo(() => {
    const total = items.reduce((a, i) => a + i.unitPrice * i.quantity, 0);
    const cost = items.reduce((a, i) => a + i.supplierCost * i.quantity, 0);
    const margin = total - cost;
    const vat = margin > 0 ? margin * 0.2 : 0;
    return { total, margin, vat };
  }, [items]);

  const load = () => api<Quotation[]>('/api/quotations').then(setQuotations);
  useEffect(() => {
    api<Client[]>('/api/clients').then(setClients);
    load();
  }, []);

  const create = async () => {
    await api('/api/quotations', { method: 'POST', body: JSON.stringify({ clientId, items }) });
    setItems([{ serviceType: 'Flight', description: 'Round-trip', unitPrice: 0, quantity: 1, supplierCost: 0 }]);
    load();
  };

  return (
    <Layout>
      <h1 className="mb-4 text-xl font-semibold">Quotations</h1>
      <div className="mb-4 rounded border p-3">
        <select className="mb-2 w-full rounded border p-2" onChange={(e) => setClientId(Number(e.target.value))} value={clientId}>
          <option value={0}>Select client</option>
          {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        {items.map((it, idx) => (
          <div className="mb-2 grid gap-2 sm:grid-cols-5" key={idx}>
            <input className="rounded border p-2" value={it.serviceType} onChange={(e)=>setItems((p)=>p.map((x,i)=>i===idx?{...x,serviceType:e.target.value}:x))} />
            <input className="rounded border p-2" value={it.description} onChange={(e)=>setItems((p)=>p.map((x,i)=>i===idx?{...x,description:e.target.value}:x))} />
            <input className="rounded border p-2" type="number" value={it.unitPrice} onChange={(e)=>setItems((p)=>p.map((x,i)=>i===idx?{...x,unitPrice:Number(e.target.value)}:x))} />
            <input className="rounded border p-2" type="number" value={it.quantity} onChange={(e)=>setItems((p)=>p.map((x,i)=>i===idx?{...x,quantity:Number(e.target.value)}:x))} />
            <input className="rounded border p-2" type="number" value={it.supplierCost} onChange={(e)=>setItems((p)=>p.map((x,i)=>i===idx?{...x,supplierCost:Number(e.target.value)}:x))} />
          </div>
        ))}
        <button className="mr-2 rounded border px-3 py-2" onClick={() => setItems((p) => [...p, { serviceType: 'Hotel', description: '', unitPrice: 0, quantity: 1, supplierCost: 0 }])} type="button">+ Item</button>
        <button className="rounded bg-slate-900 px-3 py-2 text-white" onClick={create} type="button">Save Quotation</button>
        <p className="mt-3 text-sm">Total: {totals.total.toFixed(2)} | Margin: {totals.margin.toFixed(2)} | VAT: {totals.vat.toFixed(2)}</p>
      </div>
      <div className="space-y-2">
        {quotations.map((q) => (
          <div className="rounded border p-3" key={q.id}>
            #{q.id} · {q.client?.name} · {q.status} · Total {q.totalAmount} · Margin {q.margin} · VAT {q.vatAmount}
            <div className="mt-2 flex gap-2">
              <button className="rounded border px-2 py-1" onClick={() => api(`/api/quotations/${q.id}/approve`, { method: 'POST' }).then(load)} type="button">Approve → Booking</button>
              <a className="rounded border px-2 py-1" href={`/api/quotations/${q.id}/pdf`} target="_blank">PDF</a>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
}
