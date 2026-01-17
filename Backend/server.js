require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const connectDB = require('./mongodb/mongodb');
const routes = require('./routes/user-auth-routes.js');
const msgRoutes = require('./routes/user-message-routes.js');
const app = express();

// middlewear
app.use(cookieParser());// allow you to parse the userInfo through cookie
app.use(express.json());
app.use('/api/auth', routes);
app.use('/api/msg', msgRoutes);

// call other function
connectDB();


const PORT = process.env.PORT;

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
});




