const router = require('express').Router();
const controller = require('../controllers/voyageController');

router.post('/', controller.create);
router.get('/', controller.findAll);
router.get('/prochains', controller.prochains);
router.get('/:id', controller.findById);
router.post('/:id/reserver', controller.reserver);

module.exports = router;
