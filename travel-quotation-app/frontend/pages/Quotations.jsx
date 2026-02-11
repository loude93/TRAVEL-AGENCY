import { useEffect, useMemo, useState } from 'react';
import QuotationForm from '../components/QuotationForm';
import QuotationDetails from './QuotationDetails';
import { api } from '../services/api';

const defaultForm = {
  client_id: '',
  package_id: '',
  quantity: 1,
  discount: 0,
  selectedExtras: [],
};

export default function Quotations() {
  const [clients, setClients] = useState([]);
  const [packages, setPackages] = useState([]);
  const [quotations, setQuotations] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [form, setForm] = useState(defaultForm);
  const [filters, setFilters] = useState({ client_id: '', status: '', date: '' });

  const load = () => {
    api.listQuotations(filters).then(setQuotations).catch(() => setQuotations([]));
  };

  useEffect(() => {
    api.listClients().then(setClients).catch(() => setClients([]));
    api.listPackages().then(setPackages).catch(() => setPackages([]));
  }, []);

  useEffect(() => {
    load();
  }, [filters.client_id, filters.status, filters.date]);

  const selectedQuotation = useMemo(
    () => quotations.find((quotation) => quotation.id === selectedId),
    [quotations, selectedId]
  );

  const handleSave = async (status) => {
    const selectedPackage = packages.find((pkg) => pkg.id === Number(form.package_id));
    const selected_extras = (selectedPackage?.optional_extras || []).filter((extra) =>
      form.selectedExtras.includes(extra.name)
    );

    await api.createQuotation({
      ...form,
      selected_extras,
      status,
    });

    setForm(defaultForm);
    load();
  };

  const remove = async (id) => {
    await api.deleteQuotation(id);
    if (id === selectedId) setSelectedId(null);
    load();
  };

  return (
    <div className="space-y-6">
      <QuotationForm
        clients={clients}
        form={form}
        onChange={(field, value) => setForm((prev) => ({ ...prev, [field]: value }))}
        onSave={() => handleSave('Draft')}
        onSend={() => handleSave('Sent')}
        packages={packages}
      />

      <div className="rounded border p-4">
        <h3 className="mb-2 font-semibold">Quotation History</h3>
        <div className="mb-3 grid grid-cols-3 gap-2">
          <select className="rounded border p-2" onChange={(e) => setFilters((prev) => ({ ...prev, client_id: e.target.value }))} value={filters.client_id}>
            <option value="">All Clients</option>
            {clients.map((client) => (
              <option key={client.id} value={client.id}>{client.name}</option>
            ))}
          </select>
          <select className="rounded border p-2" onChange={(e) => setFilters((prev) => ({ ...prev, status: e.target.value }))} value={filters.status}>
            <option value="">All Statuses</option>
            {['Draft', 'Sent', 'Accepted', 'Rejected'].map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
          <input className="rounded border p-2" onChange={(e) => setFilters((prev) => ({ ...prev, date: e.target.value }))} type="date" value={filters.date} />
        </div>

        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              <th className="border p-2">Client</th>
              <th className="border p-2">Package</th>
              <th className="border p-2">Total</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {quotations.map((quotation) => (
              <tr key={quotation.id}>
                <td className="border p-2">{quotation.client?.name}</td>
                <td className="border p-2">{quotation.package?.name}</td>
                <td className="border p-2">${quotation.total.toFixed(2)}</td>
                <td className="border p-2">{quotation.status}</td>
                <td className="border p-2">
                  <div className="flex gap-2">
                    <button className="rounded border px-2 py-1" onClick={() => setSelectedId(quotation.id)} type="button">View</button>
                    <button className="rounded border px-2 py-1" onClick={() => api.updateQuotation(quotation.id, { status: 'Accepted' }).then(load)} type="button">Mark Accepted</button>
                    <button className="rounded border px-2 py-1 text-red-600" onClick={() => remove(quotation.id)} type="button">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <QuotationDetails getPdfUrl={api.getQuotationPdfUrl} quotation={selectedQuotation} />
    </div>
  );
}
