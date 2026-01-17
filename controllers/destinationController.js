const { Destination, Voyage, Hebergement, Activite } = require('../models');

exports.create = async (req, res) => {
  const destination = await Destination.create(req.body);
  res.status(201).json(destination);
};

exports.findAll = async (req, res) => {
  res.json(await Destination.findAll());
};

exports.findById = async (req, res) => {
  const destination = await Destination.findByPk(req.params.id, {
    include: [Voyage, Hebergement, Activite]
  });
  res.json(destination);
};

exports.getVoyages = async (req, res) => {
  const voyages = await Voyage.findAll({
    where: { destinationId: req.params.id }
  });
  res.json(voyages);
};

exports.byContinent = async (req, res) => {
  res.json(await Destination.findAll({
    where: { continent: req.params.continent }
  }));
};
