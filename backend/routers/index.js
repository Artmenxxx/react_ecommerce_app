const express = require('express');
const router = express.Router();
const userRouter = require('./userRoute');
const productRouter = require('./productRoute');
const brandRouter = require('./brandRouter');
const typeRouter = require('./typeRouter');
//const basketRouter = require('./basketRouter');
//const searchRouter = require('./searchRoute');

router.use('/user',userRouter)
router.use('/type',typeRouter)
router.use('/brand',brandRouter)
router.use('/products',productRouter)
//router.use('/basket', basketRouter);
//router.use('/search', searchRouter);



module.exports = router;
