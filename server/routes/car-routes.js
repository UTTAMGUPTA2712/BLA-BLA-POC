const { car_controller } = require('../controllers');
const { auth_middleware } = require('../middleware');

const router = require('express').Router();

router
    .use(auth_middleware.authtenticate)
    .route("/")
    .get(car_controller.get_filtered_cars)
    .post(car_controller.create_or_update_car);

// router
//     .route("/:car_id")
//     .get(car_controller.get_car_by_id)

module.exports = router;
