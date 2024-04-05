const { ride_controller } = require('../controllers');
const { auth_middleware } = require('../middleware');

const router = require('express').Router();

router
    .use(auth_middleware.authtenticate)
    .route("/")
    .get(ride_controller.get_filtered_rides)
    .post(ride_controller.create_ride);


router
    .use(auth_middleware.authtenticate)
    .route("/:ride_id")
    .get(ride_controller.get_ride_by_id)
module.exports = router;
