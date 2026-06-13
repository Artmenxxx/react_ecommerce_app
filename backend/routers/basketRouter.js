const express = require('express');
const router = express.Router();
const basketControl = require('../controllers/basketControl');
const authMiddleware = require('../middlware/authMiddleware');

router.post('/', authMiddleware, basketControl.addProduct);
router.get('/', authMiddleware, basketControl.getBasket);
router.delete('/:id', authMiddleware, basketControl.removeProduct);

module.exports = router;