const express = require('express');
const router = express.Router();
const productControl = require('../controllers/productControl');

router.post('/', productControl.creat);
router.get('/', productControl.getAll);
router.get('/:id', productControl.getOne);


module.exports = router;
