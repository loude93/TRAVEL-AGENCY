import jsPDF from 'jspdf';

export function quotationPdfBuffer(params: {
  quotationId: number;
  clientName: string;
  status: string;
  totalAmount: number;
  margin: number;
  vatAmount: number;
}) {
  const doc = new jsPDF();
  doc.setFontSize(18);
  doc.text('Travel Agency Quotation', 20, 20);
  doc.setFontSize(12);
  doc.text(`Quotation: #${params.quotationId}`, 20, 35);
  doc.text(`Client: ${params.clientName}`, 20, 45);
  doc.text(`Status: ${params.status}`, 20, 55);
  doc.text(`Total Amount: ${params.totalAmount.toFixed(2)} MAD`, 20, 70);
  doc.text(`Margin: ${params.margin.toFixed(2)} MAD`, 20, 80);
  doc.text(`VAT (20% on margin): ${params.vatAmount.toFixed(2)} MAD`, 20, 90);
  doc.text('Agency Logo: Travel Agency Web App', 20, 110);

  return Buffer.from(doc.output('arraybuffer'));
}
