const router = require('express').Router();
const controller = require('../controllers/destinationController');

router.post('/', controller.create);
router.get('/', controller.findAll);
router.get('/:id', controller.findById);
router.get('/:id/voyages', controller.getVoyages);
router.get('/continent/:continent', controller.byContinent);

module.exports = router;
