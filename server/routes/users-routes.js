const { user_controller } = require('../controllers');
const { auth_middleware } = require('../middleware');

const router = require('express').Router();

router
    .route("/")
    .get(user_controller.get_filtered_users)
    .post(user_controller.create_user);

router
    .route("/:user_id")
    .get(user_controller.get_user_by_id)

router
    .use(auth_middleware.authtenticate)
    .use(auth_middleware.admin)
    .route("/:user_id")
    .put(user_controller.edit_user)
    .delete(user_controller.archive_user)
    .patch(user_controller.restore_user);

module.exports = router;
