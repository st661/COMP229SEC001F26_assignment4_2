import mongoose from 'mongoose'

const Qualification = new mongoose.Schema({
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

export default mongoose.model('Qualification', Qualification);