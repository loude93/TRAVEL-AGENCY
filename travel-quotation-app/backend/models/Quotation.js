const { quotations, now } = require('./dataStore');
const Client = require('./Client');
const TravelPackage = require('./Package');

const TAX_RATE = 0.1;

class Quotation {
  static all(filters = {}) {
    return quotations.filter((quotation) => {
      const byClient = filters.client_id ? quotation.client_id === Number(filters.client_id) : true;
      const byStatus = filters.status ? quotation.status === filters.status : true;
      const byDate = filters.date
        ? quotation.created_at.slice(0, 10) === filters.date
        : true;

      return byClient && byStatus && byDate;
    });
  }

  static findById(id) {
    return quotations.find((quotation) => quotation.id === Number(id));
  }

  static calculateTotals({ package_id, quantity, selected_extras = [], discount = 0 }) {
    const pkg = TravelPackage.findById(package_id);
    if (!pkg) throw new Error('Package not found');

    const qty = Number(quantity || 1);
    const extrasTotal = selected_extras.reduce((acc, item) => acc + Number(item.price || 0), 0) * qty;
    const subtotal = Number(pkg.base_price) * qty + extrasTotal;
    const tax = subtotal * TAX_RATE;
    const discountValue = Number(discount || 0);
    const total = subtotal + tax - discountValue;

    return {
      subtotal,
      tax,
      discount: discountValue,
      total,
      extras_total: extrasTotal,
      tax_rate: TAX_RATE,
    };
  }

  static create(payload) {
    const client = Client.findById(payload.client_id);
    const pkg = TravelPackage.findById(payload.package_id);
    if (!client || !pkg) {
      throw new Error('Client or package not found');
    }

    const calculations = this.calculateTotals(payload);
    const id = quotations.length ? quotations[quotations.length - 1].id + 1 : 1;
    const record = {
      id,
      client_id: Number(payload.client_id),
      package_id: Number(payload.package_id),
      quantity: Number(payload.quantity || 1),
      selected_extras: payload.selected_extras || [],
      status: payload.status || 'Draft',
      ...calculations,
      created_at: now(),
      updated_at: now(),
    };

    quotations.push(record);
    return record;
  }

  static update(id, payload) {
    const quotation = this.findById(id);
    if (!quotation) return null;

    const calculations = this.calculateTotals({
      package_id: payload.package_id || quotation.package_id,
      quantity: payload.quantity || quotation.quantity,
      selected_extras: payload.selected_extras || quotation.selected_extras,
      discount: payload.discount ?? quotation.discount,
    });

    Object.assign(quotation, payload, calculations, { updated_at: now() });
    return quotation;
  }

  static delete(id) {
    const index = quotations.findIndex((quotation) => quotation.id === Number(id));
    if (index === -1) return false;
    quotations.splice(index, 1);
    return true;
  }
}

module.exports = Quotation;
