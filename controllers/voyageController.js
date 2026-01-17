const { Voyage, Destination, Activite, Reservation } = require('../models');
const { Op } = require('sequelize');

exports.create = async (req, res) => {
  const voyage = await Voyage.create(req.body);
  res.status(201).json(voyage);
};

exports.findAll = async (req, res) => {
  const where = {};
  if (req.query.prixMax) where.prixBase = { [Op.lte]: req.query.prixMax };
  if (req.query.destinationId) where.destinationId = req.query.destinationId;

  const voyages = await Voyage.findAll({ where });
  res.json(voyages);
};

exports.findById = async (req, res) => {
  const voyage = await Voyage.findByPk(req.params.id, {
    include: [Destination, Activite]
  });
  res.json(voyage);
};

exports.prochains = async (req, res) => {
  const now = new Date();
  const future = new Date();
  future.setDate(now.getDate() + 30);

  const voyages = await Voyage.findAll({
    where: { dateDepart: { [Op.between]: [now, future] } }
  });
  res.json(voyages);
};

exports.reserver = async (req, res) => {
  const { clientId, nombrePersonnes } = req.body;
  const voyage = await Voyage.findByPk(req.params.id);

  if (voyage.placesDisponibles < nombrePersonnes) {
    return res.status(400).json({ message: 'Plus assez de places' });
  }

  const prixTotal = voyage.prixBase * nombrePersonnes;

  await Reservation.create({
    clientId,
    voyageId: voyage.id,
    nombrePersonnes,
    prixTotal,
    statut: 'Confirmée'
  });

  voyage.placesDisponibles -= nombrePersonnes;
  await voyage.save();

  res.json({ message: 'Réservation confirmée', prixTotal });
};
