const express = require('express');
const router = express.Router();
const brandControl = require('../controllers/brandControl');

router.post('/', brandControl.creat);
router.get('/', brandControl.getAll);


module.exports = router;
