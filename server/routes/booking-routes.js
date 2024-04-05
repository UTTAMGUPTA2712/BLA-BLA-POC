const { booking_controller } = require('../controllers');
const { auth_middleware } = require('../middleware');

const router = require('express').Router();

router
    .use(auth_middleware.authtenticate)
    .route("/")
    .get(booking_controller.get_filtered_bookings)
    .post(booking_controller.create_booking);

module.exports = router;
