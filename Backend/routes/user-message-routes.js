
const express = require('express');
const router = express.Router();
const protectedRoute = require('../middlwares/protect-route.js');
const {allTheLeftSideUsers, chatWithYourFriend, sendMessage} = require('../controller/user-message-controller.js')
// this is for all the user except you, all the user shown in left side
router.get('/get', protectedRoute ,allTheLeftSideUsers);

// get all the messages in my chat
router.get('/:id', protectedRoute, chatWithYourFriend);

// send message to your frind, here we take text, imgages
router.post(':id/send', protectedRoute, sendMessage);

module.exports = router
