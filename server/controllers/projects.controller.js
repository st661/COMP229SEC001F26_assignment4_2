import Project from "../models/projects.model.js"
import extend from "lodash/extend.js"
import errorHandler from "./error.controller.js"
import formidable from "formidable";
import fs from "fs";

const create = (req, res) => {
    let form = formidable({ keepExtensions: true });
    form.parse(req, async (err, fields) => {
         if (err) {
      res.status(400).json({
        message: "Education or project is not saved",
      });
    }
        Object.keys(fields).forEach((key) => {
            fields[key] = Array.isArray(fields[key]) ? fields[key][0] : fields[key];
        });

        const project = new Project(fields);
        project.owner = req.profile;

        try {
            const result = await project.save();
            return res.status(201).json(result);
        } catch (saveError) {
            return res.status(400).json({
                error: saveError.message || "Education or project could not be saved.",
            });
        }
    });
};

const projectByID = async (req, res, next, id) => {
    try {
        let project = await Project.findById(id).populate("owner", "_id name").exec();
        if (!project)
            return res.status("400").json({
        error: "Education or project not found",
        });
        req.project = project;
        next();
    } catch (err) {
        return res.status("400").json({
            error: "Could not retrieve education or project",
        });
    }
};

const read = (req, res) => {
    req.project.image = undefined;
    return res.json(req.project);
};

const update = (req, res) => {
    let form = formidable({ keepExtensions: true });
    form.parse(req, async (err, fields, files) => {
        if (err) {
            res.status(400).json({
                message: "Photo could not be uploaded",
            });
        }
        Object.keys(fields).forEach((key) => (fields[key] = fields[key][0]));
        Object.keys(files).forEach((key) => (files[key] = files[key][0]));
        Object.keys(files).forEach((key) => (files[key] = files[key][0]));
        let project = req.project;
        project = extend(project, fields);
        project.updated = Date.now();
        // if (files.image) {
        //     project.image.data = fs.readFileSync(files.image.filepath);
        //     project.image.contentType = files.image.mimetype;
        // }
        try {
            let result = await project.save();
            res.json(result);
        } catch (err) {
            return res.status(400).json({
                error: errorHandler.getErrorMessage(err),
            });
        }
    });
};

const remove = async (req, res) => {
    try {
        let project = req.project;
        let deletedProject = await Project.deleteOne({ _id: project._id });
        res.json(deletedProject);
    } catch (err) {
        return res.status(400).json({
            error: errorHandler.getErrorMessage(err),
        });
    }
};

const list = async (req, res) => {
    try {
        let projects = await Project.find().populate("owner", "_id name");
        res.json(projects);
    } catch (err) {
        return res.status(400).json({
            error: errorHandler.getErrorMessage(err),
        });
    }
};

const listByOwner = async (req, res) => {
    try {
        let projects = await Project.find({ owner: req.profile._id }).populate(
            "owner",
            "_id name"
        );
        res.json(projects);
    } catch (err) {
        return res.status(400).json({
            error: errorHandler.getErrorMessage(err),
        });
    }
};

const isOwner = (req, res, next) => {
    const isOwner = req.project && req.auth && req.project.owner._id == req.auth._id;

    if (!isOwner) {
        return res.status("403").json({
            error: "User is not authorized",
        });
    }
    next();
};

export default {
    create,
    projectByID,
    // photo,
    // defaultPhoto,
    list,
    listByOwner,
    read,
    update,
    isOwner,
    remove,
    list,
}

// import Project from "../models/projects.model.js"
// import extend from "lodash/extend.js"
// import errorHandler from "./error.controller.js"

// const create = async (req, res) => {
//     const project = new Project(req.body);
//     try {
//         await project.save();
//         return res.status(200).json({
//             message: "Successfully signed up!",
//         });
//     } catch (err) {
//         return res.status(400).json({
//             error: errorHandler.getErrorMessage(err),
//         });
//     }
// };

// const list = async (req, res) => {
//     try {
//         let projects = await Project.find().select("title firstname lastname email completion description");
//         res.json(projects);
//     } catch (err) {
//         return res.status(400).json({
//             error: errorHandler.getErrorMessage(err),
//         });
//     }
// };

// const projectByID = async (req, res, next, id) => {
//     try {
//         let project = await Project.findById(id);
//         if (!project)
//             return res.status(400).json({
//                 error: "User not found",
//             });
//         req.profile = project;
//         next();
//     } catch (err) {
//         return res.status(400).json({
//             error: "Could not retrieve project",
//         });
//     }
// };

// const read = (req, res) => {
//     req.profile.salt = undefined;
//     return res.json(req.profile);
// };

// const update = async (req, res) => {
//     try {
//         let project = req.profile;
//         project = extend(project, req.body);
//         // project.updated = Date.now();
//         await project.save();
//         project.salt = undefined;
//         res.json(project);
//     } catch (err) {
//         return res.status(400).json({
//             error: errorHandler.getErrorMessage(err),
//         });
//     }
// };

// const remove = async (req, res) => {
//     try {
//         let project = req.profile;
//         let deletedProject = await project.deleteOne();
//         deletedProject.salt = undefined;
//         res.json(deletedProject);
//     } catch (err) {
//         return res.status(400).json({
//             error: errorHandler.getErrorMessage(err),
//         });
//     }
// };

// const removeAll = async (req, res) => {
//     try {
//         // let project = req.profile;
//         await Project.deleteMany({});
//         // project.salt = undefined;
//         res.status(200).json({
//             message: "All projects are deleted."
//         });
//     } catch (err) {
//         return res.status(400).json({
//             error: errorHandler.getErrorMessage(err),
//         });
//     }
// };

// export default { create, projectByID, read, list, remove, removeAll, update };