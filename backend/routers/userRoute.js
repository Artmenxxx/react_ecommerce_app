const express = require('express');
const router = express.Router();
const userControl = require('../controllers/userControl');
const authMiddleware = require('../middlware/authMiddleware');
const validate = require("../middlware/validateMiddleware")
const {userSchema} = require('../Security/validateInput')


router.post('/registr',  validate(userSchema),userControl.registration ) 
router.post('/login', validate(userSchema),userControl.login)
router.get('/auth', authMiddleware,userControl.check )


module.exports = router;
