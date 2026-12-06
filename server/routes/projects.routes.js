import express from 'express'
import usersCtrl from "../controllers/users.controller.js";
import authCtrl from "../controllers/auth.controller.js";
import projectCtrl from '../controllers/projects.controller.js'

const router = express.Router()

router.route('/api/projects').post(projectCtrl.create)
router.route('/api/projects').get(projectCtrl.list)
router
    .route("/api/projects/by/:userId")
    .post(
        authCtrl.requireSignin,
        authCtrl.hasAuthorization,
        usersCtrl.isEditor,
        projectCtrl.create
    )
    .get(authCtrl.requireSignin, authCtrl.hasAuthorization, projectCtrl.listByOwner);
router
    .route("/api/projects/:projectId")
    .get(projectCtrl.read)
    .put(authCtrl.requireSignin, projectCtrl.isOwner, projectCtrl.update)
    .delete(authCtrl.requireSignin, projectCtrl.isOwner, projectCtrl.remove);
router
    .route("/api/projects/logo/:projectId")
//     .get(projectCtrl.photo, projectCtrl.defaultPhoto);
// router.route("/api/projects/defaultphoto").get(projectCtrl.defaultPhoto);
router.param("projectId", projectCtrl.projectByID)
router.param("userId", usersCtrl.usersByID);

// router.param('id', projectCtrl.projectByID)
// router.route('/api/projects/:id').get(projectCtrl.read)
// router.route('/api/projects/:id').put(projectCtrl.update)
// router.route('/api/projects/:id').delete(projectCtrl.remove)
// router.route('/api/projects/').delete(projectCtrl.removeAll)

export default router

// import express from 'express'
// import projectCtrl from '../controllers/projects.controller.js'

// const router = express.Router()

// router.route('/api/projects').post(projectCtrl.create)
// router.route('/api/projects').get(projectCtrl.list)
// router.param('id', projectCtrl.projectByID)
// router.route('/api/projects/:id').get(projectCtrl.read)
// router.route('/api/projects/:id').put(projectCtrl.update)
// router.route('/api/projects/:id').delete(projectCtrl.remove)
// router.route('/api/projects/').delete(projectCtrl.removeAll)

// export default router