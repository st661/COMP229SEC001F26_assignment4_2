import mongoose from 'mongoose'

const Contact = new mongoose.Schema({
    firstname: {
        type: String,
        trim: true,
        required: 'First name is required'
    },
    lastname: {
        type: String,
        trim: true,
        required: 'Last name is required'
    },
    phonenumber: {
        type: String,
        trim: true,
        required: 'Phone number is required'
    },
    email: {
        type: String,
        trim: true,
        unique: 'Email already exists',
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please fill a valid email address'],
        required: 'Email is required'
    },
    description: {
        type: String,
        trim: true,
        // required: 'Description is required'
    }
});

export default mongoose.model('Contact', Contact);