import PDFExporter from '../components/PDFExporter';

export default function QuotationDetails({ quotation, getPdfUrl }) {
  if (!quotation) {
    return <p className="text-sm text-slate-500">Select a quotation to preview details.</p>;
  }

  return (
    <div className="space-y-2 rounded border p-4">
      <h3 className="font-semibold">Quotation #{quotation.id}</h3>
      <p>Client: {quotation.client?.name}</p>
      <p>Package: {quotation.package?.name}</p>
      <p>Status: {quotation.status}</p>
      <p>Total: ${quotation.total.toFixed(2)}</p>
      <PDFExporter getPdfUrl={getPdfUrl} quotationId={quotation.id} />
    </div>
  );
}
