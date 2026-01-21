const express = require('express');
const router = express.Router();
const auth = require('./auth');
const myProfileController = require('../controllers/myProfileController')

router.get('/myProfile',auth, myProfileController.myProfile_getMyProfileData)
router.put('/myProfile/update', auth, myProfileController.myProfile_updateProfile)

module.exports = router;