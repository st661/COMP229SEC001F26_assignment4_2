import express from 'express'
import usersCtrl from "../controllers/users.controller.js";
import authCtrl from "../controllers/auth.controller.js";
import serviceCtrl from '../controllers/services.controller.js'

const router = express.Router()

router.route('/api/services').post(serviceCtrl.create)
router.route('/api/services').get(serviceCtrl.list)
router
    .route("/api/services/by/:userId")
    .post(
        authCtrl.requireSignin,
        authCtrl.hasAuthorization,
        usersCtrl.isEditor,
        serviceCtrl.create
    )
    .get(authCtrl.requireSignin, authCtrl.hasAuthorization, serviceCtrl.listByOwner);
router
    .route("/api/services/:serviceId")
    .get(serviceCtrl.read)
    .put(authCtrl.requireSignin, serviceCtrl.isOwner, serviceCtrl.update)
    .delete(authCtrl.requireSignin, serviceCtrl.isOwner, serviceCtrl.remove);
router
    .route("/api/services/logo/:serviceId")
    .get(serviceCtrl.photo, serviceCtrl.defaultPhoto);
router.route("/api/services/defaultphoto").get(serviceCtrl.defaultPhoto);
router.param("serviceId", serviceCtrl.serviceByID)
router.param("userId", usersCtrl.usersByID);

// router.param('id', serviceCtrl.serviceByID)
// router.route('/api/services/:id').get(serviceCtrl.read)
// router.route('/api/services/:id').put(serviceCtrl.update)
// router.route('/api/services/:id').delete(serviceCtrl.remove)
// router.route('/api/services/').delete(serviceCtrl.removeAll)

export default router