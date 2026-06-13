const express = require('express');
const router = express.Router();
const typeControl = require('../controllers/typeControl');
const checkRole = require('../middlware/checkRoleMiddleware');

router.post('/',checkRole('ADMIN'), typeControl.creat);
router.get('/',typeControl.getAll);


module.exports = router;
