import mongoose from 'mongoose'

const Project = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
        required: 'Name is required'
    },
    // completion: {
    //     type: Date,
    //     default: Date.now
    // },
    completion: {
        type: String,
        trim: true,
        // required: 'Completion is required'
    },
    description: {
        type: String,
        trim: true,
        // required: 'Description is required'
    },
    owner: {
        type: mongoose.Schema.ObjectId,
        ref: "Users",
    },
    // salt: String
});

export default mongoose.model('Project', Project);

// import mongoose from 'mongoose'

// const Project = new mongoose.Schema({
//     title: {
//         type: String,
//         trim: true,
//         required: 'Title is required'
//     },
//     firstname: {
//         type: String,
//         trim: true,
//         required: 'First name is required'
//     },
//     lastname: {
//         type: String,
//         trim: true,
//         required: 'Last name is required'
//     },
//     email: {
//         type: String,
//         trim: true,
//         unique: 'Email already exists',
//         // match: [/.+\@.+\.._/, 'Please fill a valid email address'],
//         match: [/.+@.+\..+/, 'Please fill a valid email address'],
//         required: 'Email is required'
//     },
//     completion: {
//         type: Date,
//         default: Date.now
//     },
//     description: {
//         type: String,
//         trim: true,
//         required: 'Description is required'
//     },
//     salt: String
// }, {
//     versionKey: false
// });

// export default mongoose.model('Project', Project);