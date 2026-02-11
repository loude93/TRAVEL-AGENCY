const Client = require('../models/Client');

exports.list = (_req, res) => {
  res.json(Client.all());
};

exports.create = (req, res) => {
  if (!req.body.name) {
    return res.status(400).json({ message: 'Name is required' });
  }

  const client = Client.create(req.body);
  return res.status(201).json(client);
};
