exports.renderQuotationPdf = ({ quotation, client, pkg }) => {
  const lines = [
    '%PDF-1.1',
    '1 0 obj<<>>endobj',
    '2 0 obj<< /Type /Page /Parent 3 0 R /Contents 4 0 R >>endobj',
    '3 0 obj<< /Type /Pages /Count 1 /Kids [2 0 R] >>endobj',
    `4 0 obj<< /Length 200 >>stream\nBT /F1 12 Tf 50 750 Td (Travel Agency Quotation) Tj T* (Client: ${client.name}) Tj T* (Package: ${pkg.name}) Tj T* (Total: $${quotation.total.toFixed(2)}) Tj ET\nendstream endobj`,
    '5 0 obj<< /Type /Catalog /Pages 3 0 R >>endobj',
    'xref',
    '0 6',
    '0000000000 65535 f ',
    '0000000010 00000 n ',
    '0000000030 00000 n ',
    '0000000090 00000 n ',
    '0000000150 00000 n ',
    '0000000400 00000 n ',
    'trailer<< /Root 5 0 R /Size 6 >>',
    'startxref',
    '470',
    '%%EOF',
  ].join('\n');

  return Buffer.from(lines, 'utf8');
};
