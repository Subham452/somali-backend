
const express = require('express');
const router = express.Router();
const protectRoute = require('../middlwares/protect-route.js');
const {signIn, signUp, getAllUsers, authCheck, logout, profilePicture} = require('../controller/user-auth-controller.js');

router.post('/signin', signIn);
router.post('/signup', signUp);
router.post('/logout', logout);
router.get('/getalluser', protectRoute ,getAllUsers);
router.get('/chech', protectRoute, authCheck);// check user is authenticated or not
router.post('/upload', protectRoute, profilePicture);

module.exports = router
