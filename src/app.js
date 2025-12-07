require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const mongoose = require('mongoose');
const app = express();
const userRoutes = require('./routes/users.js');
const { DATABASE_URL } = require('./config/variables.js');

mongoose.connect(DATABASE_URL)
    .then(console.log('db is connected'))
    .catch(err => console.error(err))

// settings
app.set('port', process.env.PORT || 3000);


// middleware
app.use(morgan('dev'));
app.use(express.json());

// routes
app.use('/users', userRoutes);
// static files
// error handlers

//start the server 
app.listen(app.get('port'), () => {
    console.log(`server on port http://localhost:${app.get('port')}`);
});

