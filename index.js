// created express instance
const express = require('express');
const app = express();

// imported dotenv library
require('dotenv').config(); 
const PORT = process.env.PORT

// middleware(parser)
app.use(express.json());

// import the routes
const blogRoutes = require('./routes/blogs'); 
app.use('/apis/v1',blogRoutes);

// connectiong to database DB
const dbConnect = require("./config/database");
dbConnect();

//start server
app.listen(PORT, () =>{
    console.log(`Live server started at URL- http://localhost:${PORT}`);
})

// added a homepage 
app.get('/', (req,res) =>{
    res.send(`<h1>HOMEPAGE</h1>`);
});