require('dotenv').config();
const express = require('express'); 
const pool = require('./config/db');
const cors = require('cors');
const PORT = process.env.PORT || 8002;

// declare all routes
const userRoutes = require('./routes/userRoutes');
const studentRoutes = require('./routes/studentRoutes');

const app = express();

//Middleware
app.use(express.json());

// No whitelist
app.use(cors());

// SIngle domain whitelist
// app.use(cors({
//     origin:'https://cruz-jerwin15-countries-v1.vercel.app/'
// }));

// Multiple domain whitelist
// const allowedOrigins = ['https://codeandbug.com','https://cruz-jerwin15-countries-v1.vercel.app/'];
// app.use(cors({
//     origin: function(origin, callback){
//         if(allowedOrigins.includes(origin) || !origin){
//             callback(null,true)
//         }else{
//             callback(new Error('Now allowed by CORS'))
//         }
//     }
// }));

//https://codeandbug.com


//Routes
app.use('/api/users', userRoutes);
app.use('/api/students', studentRoutes);
// app.use('/api/courses', courseRoutes);


// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});



