import { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function Dashboard() {
  const [stats, setStats] = useState({ clients: 0, quotations: 0 });
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    Promise.all([api.listClients(), api.listQuotations()])
      .then(([clients, quotations]) => {
        setStats({ clients: clients.length, quotations: quotations.length });
        setRecent(quotations.slice(-5).reverse());
      })
      .catch(() => {
        setStats({ clients: 0, quotations: 0 });
      });
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Welcome, Admin</h2>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-lg border p-4">Total Clients: {stats.clients}</div>
        <div className="rounded-lg border p-4">Total Quotations: {stats.quotations}</div>
      </div>
      <section>
        <h3 className="mb-3 text-lg font-semibold">Recent Quotations</h3>
        <table className="w-full border-collapse overflow-hidden rounded-lg border text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="border p-2">Client</th>
              <th className="border p-2">Package</th>
              <th className="border p-2">Qty</th>
              <th className="border p-2">Total</th>
              <th className="border p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((row) => (
              <tr key={row.id}>
                <td className="border p-2">{row.client?.name}</td>
                <td className="border p-2">{row.package?.name}</td>
                <td className="border p-2">{row.quantity}</td>
                <td className="border p-2">${row.total.toFixed(2)}</td>
                <td className="border p-2">{row.status}</td>
              </tr>
            ))}
            {!recent.length && (
              <tr>
                <td className="border p-4 text-center text-slate-500" colSpan={5}>
                  No quotations yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}
