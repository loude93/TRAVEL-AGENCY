export default function PDFExporter({ quotationId, getPdfUrl }) {
  if (!quotationId) return null;

  return (
    <a
      className="inline-flex rounded bg-emerald-600 px-3 py-2 text-sm text-white"
      href={getPdfUrl(quotationId)}
      rel="noreferrer"
      target="_blank"
    >
      Export PDF
    </a>
  );
}
