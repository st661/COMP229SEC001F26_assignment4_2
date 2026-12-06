import Service from "../models/services.model.js"
import extend from "lodash/extend.js"
import errorHandler from "./error.controller.js"
import formidable from "formidable";
import fs from "fs";

const create = (req, res) => {
    let form = formidable({ keepExtensions: true });
    form.parse(req, async (err, fields, files) => {
        if (err) {
            res.status(400).json({
                message: "Image could not be uploaded",
            });
        }
        Object.keys(fields).forEach((key) => (fields[key] = fields[key][0]));
        Object.keys(files).forEach((key) => (files[key] = files[key][0]));
        let service = new Service(fields);
        service.owner = req.profile;
        if (files.image) {
            service.image.data = fs.readFileSync(files.image.filepath);
            service.image.contentType = files.image.mimetype;
        }
        try {
            let result = await service.save();
            res.status(200).json(result);
        } catch (err) {
            return res.status(400).json({
                error: errorHandler.getErrorMessage(err),
            });
        }
    });
};

const serviceByID = async (req, res, next, id) => {
    try {
        let service = await Service.findById(id).populate("owner", "_id name").exec();
        if (!service)
            return res.status(400).json({
        error: "Education or service not found",
        });
        req.service = service;
        next();
    } catch (err) {
        return res.status(400).json({
            error: "Could not retrieve education or service",
        });
    }
};

const photo = (req, res, next) => {
    if (req.service.image.data) {
        res.set("Content-Type", req.service.image.contentType);
        return res.send(req.service.image.data);
    }
    next();
};

const defaultPhoto = (req, res) => {
    return null;
};

const read = (req, res) => {
    req.service.image = undefined;
    return res.json(req.service);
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
        let service = req.service;
        service = extend(service, fields);
        service.updated = Date.now();
        if (files.image) {
            service.image.data = fs.readFileSync(files.image.filepath);
            service.image.contentType = files.image.mimetype;
        }
        try {
            let result = await service.save();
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
        let service = req.service;
        let deletedService = await service.deleteOne({ _id: service._id });
        res.json(deletedService);
    } catch (err) {
        return res.status(400).json({
            error: errorHandler.getErrorMessage(err),
        });
    }
};

const list = async (req, res) => {
    try {
        let services = await Service.find().populate("owner", "_id name");
        res.json(services);
    } catch (err) {
        return res.status(400).json({
            error: errorHandler.getErrorMessage(err),
        });
    }
};

const listByOwner = async (req, res) => {
    try {
        let services = await Service.find({ owner: req.profile._id }).populate(
            "owner",
            "_id name"
        );
        res.json(services);
    } catch (err) {
        return res.status(400).json({
            error: errorHandler.getErrorMessage(err),
        });
    }
};

const isOwner = (req, res, next) => {
    const isOwner = req.service && req.auth && req.service.owner._id == req.auth._id;

    if (!isOwner) {
        return res.status(403).json({
            error: "User is not authorized",
        });
    }
    next();
};

export default {
    create,
    serviceByID,
    photo,
    defaultPhoto,
    list,
    listByOwner,
    read,
    update,
    isOwner,
    remove,
    list,
}

// const create = async (req, res) => {
//     const service = new service(req.body);
//     try {
//         await service.save();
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
//         let services = await service.find().select("title firstname lastname email completion description");
//         res.json(services);
//     } catch (err) {
//         return res.status(400).json({
//             error: errorHandler.getErrorMessage(err),
//         });
//     }
// };

// const serviceByID = async (req, res, next, id) => {
//     try {
//         let service = await service.findById(id);
//         if (!service)
//             return res.status(400).json({
//                 error: "service not found",
//             });
//         req.profile = service;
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
//         let service = req.profile;
//         service = extend(service, req.body);
//         // service.updated = Date.now();
//         await service.save();
//         service.salt = undefined;
//         res.json(service);
//     } catch (err) {
//         return res.status(400).json({
//             error: errorHandler.getErrorMessage(err),
//         });
//     }
// };

// const remove = async (req, res) => {
//     try {
//         let service = req.profile;
//         let deletedservice = await service.deleteOne();
//         deletedservice.salt = undefined;
//         res.json(deletedservice);
//     } catch (err) {
//         return res.status(400).json({
//             error: errorHandler.getErrorMessage(err),
//         });
//     }
// };

// const removeAll = async (req, res) => {
//     try {
//         // let service = req.profile;
//         await service.deleteMany({});
//         // service.salt = undefined;
//         res.status(200).json({
//             message: "All services are deleted."
//         });
//     } catch (err) {
//         return res.status(400).json({
//             error: errorHandler.getErrorMessage(err),
//         });
//     }
// };

// export default { create, serviceByID, read, list, remove, removeAll, update };