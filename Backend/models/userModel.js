const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    userName:{
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique:true,
    },
    password: {
        type: String,
        required: true
    },
    profileImage: {
        type: String,
        default: "",
    },
    bio: {
        type: String,
        default: "It's my pleasure to chat with you",
    },

    
},{
    timestamps: true,// createdAt
});

const users = mongoose.model('users', userSchema);

module.exports = users