import { useMemo } from 'react';

export default function QuotationForm({
  clients,
  packages,
  form,
  onChange,
  onSave,
  onSend,
}) {
  const selectedPackage = useMemo(
    () => packages.find((pkg) => pkg.id === Number(form.package_id)),
    [packages, form.package_id]
  );

  const extras = selectedPackage?.optional_extras || [];
  const extrasTotal = extras
    .filter((extra) => form.selectedExtras.includes(extra.name))
    .reduce((sum, extra) => sum + extra.price, 0) * Number(form.quantity || 1);

  const subtotal = (Number(selectedPackage?.base_price || 0) * Number(form.quantity || 1)) + extrasTotal;
  const tax = subtotal * 0.1;
  const total = subtotal + tax - Number(form.discount || 0);

  return (
    <div className="space-y-4 rounded-lg border p-4">
      <h3 className="text-lg font-semibold">Create Quotation</h3>
      <div className="grid grid-cols-2 gap-3">
        <label>
          Client
          <select className="mt-1 w-full rounded border p-2" onChange={(e) => onChange('client_id', e.target.value)} value={form.client_id}>
            <option value="">Select client</option>
            {clients.map((client) => (
              <option key={client.id} value={client.id}>{client.name}</option>
            ))}
          </select>
        </label>
        <label>
          Package
          <select className="mt-1 w-full rounded border p-2" onChange={(e) => onChange('package_id', e.target.value)} value={form.package_id}>
            <option value="">Select package</option>
            {packages.map((pkg) => (
              <option key={pkg.id} value={pkg.id}>{pkg.name}</option>
            ))}
          </select>
        </label>
        <label>
          Quantity
          <input className="mt-1 w-full rounded border p-2" min="1" onChange={(e) => onChange('quantity', e.target.value)} type="number" value={form.quantity} />
        </label>
        <label>
          Discount
          <input className="mt-1 w-full rounded border p-2" min="0" onChange={(e) => onChange('discount', e.target.value)} type="number" value={form.discount} />
        </label>
      </div>

      {extras.length > 0 && (
        <div>
          <p className="mb-2 font-medium">Optional Extras</p>
          <div className="space-y-2">
            {extras.map((extra) => (
              <label className="block" key={extra.name}>
                <input
                  checked={form.selectedExtras.includes(extra.name)}
                  onChange={(e) => {
                    const next = e.target.checked
                      ? [...form.selectedExtras, extra.name]
                      : form.selectedExtras.filter((name) => name !== extra.name);
                    onChange('selectedExtras', next);
                  }}
                  type="checkbox"
                />{' '}
                {extra.name} (${extra.price})
              </label>
            ))}
          </div>
        </div>
      )}

      <div className="rounded bg-slate-50 p-3 text-sm">
        <p>Subtotal: ${subtotal.toFixed(2)}</p>
        <p>Tax (10%): ${tax.toFixed(2)}</p>
        <p>Discount: ${Number(form.discount || 0).toFixed(2)}</p>
        <p className="font-semibold">Total: ${total.toFixed(2)}</p>
      </div>

      <div className="flex gap-2">
        <button className="rounded border px-4 py-2" onClick={onSave} type="button">Save Draft</button>
        <button className="rounded bg-slate-900 px-4 py-2 text-white" onClick={onSend} type="button">Send to Client</button>
      </div>
    </div>
  );
}
