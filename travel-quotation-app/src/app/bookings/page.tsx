'use client';

import { useEffect, useState } from 'react';
import { Layout } from '@/components/Layout';
import { api } from '@/lib/client-api';

type Booking = { id: number; paymentStatus: string; status: string; quotation: { client: { name: string } } };

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [amount, setAmount] = useState(0);

  const load = () => api<Booking[]>('/api/bookings').then(setBookings);
  useEffect(() => { load(); }, []);

  const pay = async (bookingId: number, type: 'CLIENT' | 'SUPPLIER') => {
    await api('/api/payments', {
      method: 'POST',
      body: JSON.stringify({ bookingId, amount, method: 'CARD', type }),
    });
    setAmount(0);
    load();
  };

  return (
    <Layout>
      <h1 className="mb-4 text-xl font-semibold">Bookings</h1>
      <input className="mb-3 rounded border p-2" type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} placeholder="Payment amount" />
      {bookings.map((b) => (
        <div className="mb-2 rounded border p-3" key={b.id}>
          Booking #{b.id} · {b.quotation.client.name} · {b.status} · Payment {b.paymentStatus}
          <div className="mt-2 flex gap-2">
            <button className="rounded border px-2 py-1" onClick={() => pay(b.id, 'CLIENT')} type="button">Record Client Payment</button>
            <button className="rounded border px-2 py-1" onClick={() => pay(b.id, 'SUPPLIER')} type="button">Record Supplier Payment</button>
          </div>
        </div>
      ))}
    </Layout>
  );
}
