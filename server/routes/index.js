const router = require('express').Router();

router.get('/', (req, res, next) => {
  res.json({ status: 'This is the Ride Booking Api Service' });
});

router.use('/users', require('./users-routes'));
router.use('/auth', require('./auth-routes'));
router.use('/cars', require('./car-routes'));
router.use('/rides', require('./ride-routes'));
router.use('/bookings', require('./booking-routes'));

module.exports = router;
