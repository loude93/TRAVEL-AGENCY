const Quotation = require('../models/Quotation');
const Client = require('../models/Client');
const TravelPackage = require('../models/Package');
const { renderQuotationPdf } = require('../services/pdfService');

exports.list = (req, res) => {
  const quotations = Quotation.all(req.query).map((quotation) => ({
    ...quotation,
    client: Client.findById(quotation.client_id),
    package: TravelPackage.findById(quotation.package_id),
  }));
  res.json(quotations);
};

exports.create = (req, res) => {
  try {
    const quotation = Quotation.create(req.body);
    return res.status(201).json(quotation);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

exports.update = (req, res) => {
  try {
    const quotation = Quotation.update(req.params.id, req.body);
    if (!quotation) {
      return res.status(404).json({ message: 'Quotation not found' });
    }

    return res.json(quotation);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

exports.remove = (req, res) => {
  const removed = Quotation.delete(req.params.id);
  if (!removed) {
    return res.status(404).json({ message: 'Quotation not found' });
  }

  return res.status(204).send();
};

exports.generatePdf = (req, res) => {
  const quotation = Quotation.findById(req.params.id);
  if (!quotation) {
    return res.status(404).json({ message: 'Quotation not found' });
  }

  const client = Client.findById(quotation.client_id);
  const pkg = TravelPackage.findById(quotation.package_id);

  const pdf = renderQuotationPdf({ quotation, client, pkg });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename=quotation-${quotation.id}.pdf`);
  return res.send(pdf);
};
