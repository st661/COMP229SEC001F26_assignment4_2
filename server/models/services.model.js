import mongoose from 'mongoose'

const Service = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
        required: 'Name is required'
    },
    description: {
        type: String,
        trim: true,
    },
    image: {
        data: Buffer,
        contentType: String,
    },
    owner: {
        type: mongoose.Schema.ObjectId,
        ref: "Users",
    },
    updated: Date,
    created: {
        type: Date,
        default: Date.now,
    },
});

export default mongoose.model('Service', Service);