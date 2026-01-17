const users = require('../models/userModel.js');
const jwt = require('jsonwebtoken');
const protectRoute = async(req, res, next)=>{
    try{
        const token = req.cookies.jwt;// get jwt token from cookies

        if(!token) return res.status(401).json({message:"Unauthorized user, please Signin or Signup"});

        // now user is authorized, ckeck the token is same or not
        const decode = await jwt.verify(token, process.env.JWTTOKEN);

        if(!decode) return res.sttaus(401).json("Invalid token");

        // now we get the token , so let fetch this porticular user info
        // except password
        const user = await users.findById(decode.userId).select("-password");

        if(!user) return res.status(404).json({message:`No user found with user id:${decode._userId}`});
    
        req.user = user;// store all user info to this user

        // call the fuction present next to proctectRoute()
        next();

    }

    catch(err){
        res.status(500).json({
            message:err.message,
            status:"error",
            success:false,
        });
    }
}

module.exports = protectRoute
