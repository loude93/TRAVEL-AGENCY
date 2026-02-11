import { useEffect, useState } from 'react';
import { api } from '../services/api';

const initialForm = {
  name: '',
  destination: '',
  hotel: '',
  flight: '',
  activities: '',
  duration_days: 1,
  base_price: 0,
};

export default function Packages() {
  const [packages, setPackages] = useState([]);
  const [form, setForm] = useState(initialForm);

  const load = () => api.listPackages().then(setPackages).catch(() => setPackages([]));

  useEffect(() => {
    load();
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    await api.createPackage(form);
    setForm(initialForm);
    load();
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Packages</h2>
      <form className="grid grid-cols-2 gap-3 rounded border p-4" onSubmit={submit}>
        {Object.entries(form).map(([key, value]) => (
          <label className="text-sm" key={key}>
            <span className="mb-1 block capitalize">{key.replace('_', ' ')}</span>
            <input
              className="w-full rounded border px-3 py-2"
              onChange={(event) => setForm((prev) => ({ ...prev, [key]: event.target.value }))}
              type={typeof value === 'number' ? 'number' : 'text'}
              value={value}
            />
          </label>
        ))}
        <button className="col-span-2 rounded bg-slate-900 px-4 py-2 text-white" type="submit">
          Add Package
        </button>
      </form>

      <div className="space-y-2">
        {packages.map((pkg) => (
          <article className="rounded border p-3" key={pkg.id}>
            <h3 className="font-semibold">{pkg.name}</h3>
            <p className="text-sm text-slate-500">
              {pkg.destination} • {pkg.duration_days} days • ${pkg.base_price}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
