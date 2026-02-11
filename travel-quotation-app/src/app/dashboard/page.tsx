'use client';

import { useEffect, useState } from 'react';
import { Layout } from '@/components/Layout';
import { api } from '@/lib/client-api';

type Stats = {
  quotationCount: number;
  bookingCount: number;
  pendingPayments: number;
  vatLiability: number;
  totalRevenue: number;
};

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    api<Stats>('/api/dashboard').then(setStats).catch(() => setStats(null));
  }, []);

  return (
    <Layout>
      <h1 className="mb-4 text-xl font-semibold">Dashboard</h1>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {[
          ['Quotations', stats?.quotationCount ?? 0],
          ['Bookings', stats?.bookingCount ?? 0],
          ['Pending Payments', stats?.pendingPayments ?? 0],
          ['VAT Liability', `${stats?.vatLiability ?? 0} MAD`],
          ['Revenue', `${stats?.totalRevenue ?? 0} MAD`],
        ].map(([label, value]) => (
          <div className="rounded border p-3" key={label}>
            <p className="text-xs text-slate-500">{label}</p>
            <p className="text-lg font-semibold">{value}</p>
          </div>
        ))}
      </div>
    </Layout>
  );
}
