'use client';

import { useEffect, useState } from 'react';
import { Layout } from '@/components/Layout';
import { api } from '@/lib/client-api';

type Report = { totalMargin: number; vatCollected: number; vatDeductible: number; revenue: number; expenses: number };

export default function AccountingPage() {
  const [report, setReport] = useState<Report | null>(null);

  useEffect(() => {
    api<Report>('/api/accounting-report').then(setReport).catch(() => setReport(null));
  }, []);

  return (
    <Layout>
      <h1 className="mb-4 text-xl font-semibold">Accounting & VAT</h1>
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="rounded border p-3">Total Margin: {report?.totalMargin ?? 0}</div>
        <div className="rounded border p-3">VAT Collected: {report?.vatCollected ?? 0}</div>
        <div className="rounded border p-3">VAT Deductible: {report?.vatDeductible ?? 0}</div>
        <div className="rounded border p-3">Revenue: {report?.revenue ?? 0}</div>
        <div className="rounded border p-3">Expenses: {report?.expenses ?? 0}</div>
        <div className="rounded border p-3">P&L: {(report?.revenue ?? 0) - (report?.expenses ?? 0)}</div>
      </div>
      <a className="mt-4 inline-block rounded border px-3 py-2" href="/api/accounting-report" target="_blank">Export VAT JSON (DGI-ready)</a>
    </Layout>
  );
}
