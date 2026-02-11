'use client';

import { useEffect, useState } from 'react';
import { Layout } from '@/components/Layout';
import { api } from '@/lib/client-api';

type Note = { id: number; message: string; type: string; readStatus: boolean; createdAt: string };

export default function NotificationsPage() {
  const [rows, setRows] = useState<Note[]>([]);
  useEffect(() => { api<Note[]>('/api/notifications').then(setRows); }, []);

  return (
    <Layout>
      <h1 className="mb-4 text-xl font-semibold">Notifications</h1>
      {rows.map((n) => (
        <div className="mb-2 rounded border p-3" key={n.id}>
          <p className="font-medium">{n.type}</p>
          <p>{n.message}</p>
          <p className="text-xs text-slate-500">{new Date(n.createdAt).toLocaleString()}</p>
        </div>
      ))}
    </Layout>
  );
}
