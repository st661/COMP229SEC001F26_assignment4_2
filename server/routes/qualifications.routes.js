import express from 'express'
import usersCtrl from "../controllers/users.controller.js";
import authCtrl from "../controllers/auth.controller.js";
import qualificationCtrl from '../controllers/qualifications.controller.js'

const router = express.Router()

router.route('/api/qualifications').post(qualificationCtrl.create)
router.route('/api/qualifications').get(qualificationCtrl.list)
router
    .route("/api/qualifications/by/:userId")
    .post(
        authCtrl.requireSignin,
        authCtrl.hasAuthorization,
        usersCtrl.isEditor,
        qualificationCtrl.create
    )
    .get(authCtrl.requireSignin, authCtrl.hasAuthorization, qualificationCtrl.listByOwner);
router
    .route("/api/qualifications/:qualificationId")
    .get(qualificationCtrl.read)
    .put(authCtrl.requireSignin, qualificationCtrl.isOwner, qualificationCtrl.update)
    .delete(authCtrl.requireSignin, qualificationCtrl.isOwner, qualificationCtrl.remove);
router
    .route("/api/qualifications/logo/:qualificationId")
//     .get(qualificationCtrl.photo, qualificationCtrl.defaultPhoto);
// router.route("/api/qualifications/defaultphoto").get(qualificationCtrl.defaultPhoto);
router.param("qualificationId", qualificationCtrl.qualificationByID)
router.param("userId", usersCtrl.usersByID);

// router.param('id', qualificationCtrl.qualificationByID)
// router.route('/api/qualifications/:id').get(qualificationCtrl.read)
// router.route('/api/qualifications/:id').put(qualificationCtrl.update)
// router.route('/api/qualifications/:id').delete(qualificationCtrl.remove)
// router.route('/api/qualifications/').delete(qualificationCtrl.removeAll)

export default router