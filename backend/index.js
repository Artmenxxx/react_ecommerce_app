require('dotenv').config();
const express = require('express');
const sequelize = require('./db');
const models = require('./models/models');
const cors = require('cors');
const fileUpload = require('express-fileupload');
const router = require('./routers/index');
const errorHandler = require('./middlware/ErrorHeadingMiddlware');
const path = require('path');

const PORT = process.env.PORT || 5000;

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.resolve(__dirname, 'static'))); // Serve static files from the 'static' directory
app.use(fileUpload({}));
app.use('/api', router);

// Middleware for file uploads
app.use(errorHandler);



const start = async () => {
    try{
        await sequelize.authenticate()
        await sequelize.sync();
        app.listen(PORT, () =>  console.log(`Server is running on port ${PORT}`));
    }catch (e){
        console.log(e);
    }
}

start();