const mongoose = require('mongoose');

const messageSchema = mongoose.Schema({
    senderId: {
        type: mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"User",
    },
    receiverId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User",
    },
    text: {
        type: String,
    },
    image: {
        type: String,
    },
}, {
    tmestamps:true,
});

const messages = mongoose.model("messages", messageSchema);

module.exports = messages
