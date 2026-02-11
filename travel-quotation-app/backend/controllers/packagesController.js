const TravelPackage = require('../models/Package');

exports.list = (_req, res) => {
  res.json(TravelPackage.all());
};

exports.create = (req, res) => {
  const required = ['name', 'destination', 'hotel', 'flight', 'duration_days', 'base_price'];
  const missing = required.find((field) => !req.body[field]);
  if (missing) {
    return res.status(400).json({ message: `Missing field: ${missing}` });
  }

  const pkg = TravelPackage.create(req.body);
  return res.status(201).json(pkg);
};

exports.update = (req, res) => {
  const pkg = TravelPackage.update(req.params.id, req.body);
  if (!pkg) {
    return res.status(404).json({ message: 'Package not found' });
  }

  return res.json(pkg);
};
