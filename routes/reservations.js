const router = require('express').Router();
const controller = require('../controllers/reservationController');

router.post('/', controller.create);
router.get('/client/:clientId', controller.byClient);
router.get('/voyage/:voyageId', controller.byVoyage);
router.put('/:id/annuler', controller.cancel);

module.exports = router;
