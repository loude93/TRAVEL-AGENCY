export const VAT_RATE = 0.2;

export type ServiceLine = {
  unitPrice: number;
  quantity: number;
  supplierCost: number;
};

export function computeQuotationTotals(items: ServiceLine[]) {
  const totalAmount = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const supplierTotal = items.reduce((acc, item) => acc + item.supplierCost * item.quantity, 0);
  const margin = totalAmount - supplierTotal;
  const vatAmount = margin > 0 ? margin * VAT_RATE : 0;

  return { totalAmount, supplierTotal, margin, vatAmount };
}
