const { Client } = require('../models');

exports.create = async (req, res) => {
  const client = await Client.create(req.body);
  res.status(201).json(client);
};

exports.findAll = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 10;
  const offset = (page - 1) * limit;

  const clients = await Client.findAndCountAll({ limit, offset });
  res.json(clients);
};

exports.findById = async (req, res) => {
  const client = await Client.findByPk(req.params.id);
  res.json(client);
};

exports.update = async (req, res) => {
  await Client.update(req.body, { where: { id: req.params.id } });
  res.json({ message: 'Client mis à jour' });
};

exports.delete = async (req, res) => {
  await Client.destroy({ where: { id: req.params.id } });
  res.json({ message: 'Client supprimé' });
};
