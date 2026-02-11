import { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function Clients() {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    api.listClients().then(setClients).catch(() => setClients([]));
  }, []);

  return (
    <div>
      <h2 className="mb-4 text-2xl font-semibold">Clients</h2>
      <ul className="space-y-2">
        {clients.map((client) => (
          <li className="rounded border p-3" key={client.id}>
            <div className="font-medium">{client.name}</div>
            <div className="text-sm text-slate-500">{client.email || 'No email'}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
