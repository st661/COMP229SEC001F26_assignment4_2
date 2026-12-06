import Qualification from "../models/qualifications.model.js"
import extend from "lodash/extend.js"
import errorHandler from "./error.controller.js"
import formidable from "formidable";
import fs from "fs";

const create = (req, res) => {
    let form = formidable({ keepExtensions: true });
    form.parse(req, async (err, fields) => {
         if (err) {
      res.status(400).json({
        message: "Education or qualification is not saved",
      });
    }
        Object.keys(fields).forEach((key) => {
            fields[key] = Array.isArray(fields[key]) ? fields[key][0] : fields[key];
        });

        const qualification = new Qualification(fields);
        qualification.owner = req.profile;

        try {
            const result = await qualification.save();
            return res.status(201).json(result);
        } catch (saveError) {
            return res.status(400).json({
                error: saveError.message || "Education or qualification could not be saved.",
            });
        }
    });
};

const qualificationByID = async (req, res, next, id) => {
    try {
        let qualification = await Qualification.findById(id).populate("owner", "_id name").exec();
        if (!qualification)
            return res.status("400").json({
        error: "Education or qualification not found",
        });
        req.qualification = qualification;
        next();
    } catch (err) {
        return res.status("400").json({
            error: "Could not retrieve education or qualification",
        });
    }
};

const read = (req, res) => {
    req.qualification.image = undefined;
    return res.json(req.qualification);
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
        let qualification = req.qualification;
        qualification = extend(qualification, fields);
        qualification.updated = Date.now();
        // if (files.image) {
        //     qualification.image.data = fs.readFileSync(files.image.filepath);
        //     qualification.image.contentType = files.image.mimetype;
        // }
        try {
            let result = await qualification.save();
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
        let qualification = req.qualification;
        let deletedQualification = await Qualification.deleteOne({ _id: qualification._id });
        res.json(deletedQualification);
    } catch (err) {
        return res.status(400).json({
            error: errorHandler.getErrorMessage(err),
        });
    }
};

const list = async (req, res) => {
    try {
        let qualifications = await Qualification.find().populate("owner", "_id name");
        res.json(qualifications);
    } catch (err) {
        return res.status(400).json({
            error: errorHandler.getErrorMessage(err),
        });
    }
};

const listByOwner = async (req, res) => {
    try {
        let qualifications = await Qualification.find({ owner: req.profile._id }).populate(
            "owner",
            "_id name"
        );
        res.json(qualifications);
    } catch (err) {
        return res.status(400).json({
            error: errorHandler.getErrorMessage(err),
        });
    }
};

const isOwner = (req, res, next) => {
    const isOwner = req.qualification && req.auth && req.qualification.owner._id == req.auth._id;

    if (!isOwner) {
        return res.status("403").json({
            error: "User is not authorized",
        });
    }
    next();
};

export default {
    create,
    qualificationByID,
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

// const create = async (req, res) => {
//     const qualification = new Qualification(req.body);
//     try {
//         await qualification.save();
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
//         let qualifications = await Qualification.find().select("title firstname lastname email completion description");
//         res.json(qualifications);
//     } catch (err) {
//         return res.status(400).json({
//             error: errorHandler.getErrorMessage(err),
//         });
//     }
// };

// const qualificationByID = async (req, res, next, id) => {
//     try {
//         let qualification = await Qualification.findById(id);
//         if (!qualification)
//             return res.status(400).json({
//                 error: "Qualification not found",
//             });
//         req.profile = qualification;
//         next();
//     } catch (err) {
//         return res.status(400).json({
//             error: "Could not retrieve user",
//         });
//     }
// };

// const read = (req, res) => {
//     req.profile.salt = undefined;
//     return res.json(req.profile);
// };

// const update = async (req, res) => {
//     try {
//         let qualification = req.profile;
//         qualification = extend(qualification, req.body);
//         // qualification.updated = Date.now();
//         await qualification.save();
//         qualification.salt = undefined;
//         res.json(qualification);
//     } catch (err) {
//         return res.status(400).json({
//             error: errorHandler.getErrorMessage(err),
//         });
//     }
// };

// const remove = async (req, res) => {
//     try {
//         let qualification = req.profile;
//         let deletedQualification = await qualification.deleteOne();
//         deletedQualification.salt = undefined;
//         res.json(deletedQualification);
//     } catch (err) {
//         return res.status(400).json({
//             error: errorHandler.getErrorMessage(err),
//         });
//     }
// };

// const removeAll = async (req, res) => {
//     try {
//         // let qualification = req.profile;
//         await Qualification.deleteMany({});
//         // qualification.salt = undefined;
//         res.status(200).json({
//             message: "All qualifications are deleted."
//         });
//     } catch (err) {
//         return res.status(400).json({
//             error: errorHandler.getErrorMessage(err),
//         });
//     }
// };

// export default { create, qualificationByID, read, list, remove, removeAll, update };