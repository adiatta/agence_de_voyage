const { Reservation, Voyage } = require('../models');

exports.create = async (req, res) => {
  const reservation = await Reservation.create(req.body);
  res.status(201).json(reservation);
};

exports.byClient = async (req, res) => {
  res.json(await Reservation.findAll({
    where: { clientId: req.params.clientId }
  }));
};

exports.byVoyage = async (req, res) => {
  res.json(await Reservation.findAll({
    where: { voyageId: req.params.voyageId }
  }));
};

exports.cancel = async (req, res) => {
  const reservation = await Reservation.findByPk(req.params.id);
  const voyage = await Voyage.findByPk(reservation.voyageId);

  voyage.placesDisponibles += reservation.nombrePersonnes;
  await voyage.save();

  reservation.statut = 'Annulée';
  await reservation.save();

  res.json({ message: 'Réservation annulée' });
};
