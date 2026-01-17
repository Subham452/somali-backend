

const jwt = require("jsonwebtoken");

const generateToken = (userId, res) => {
    // let's provide access to users fr 7 days
    const token = jwt.sign(
        {userId},
        process.env.JWTTOKEN,
        {expiresIn:'7d'},
    );

    // now token is creted, now pass this token to cookie
    res.cookie("jwt", token, {
        maxAge: 7 * 24 * 60 * 60 * 1000,// 7d 24h 60m 60s 1000ms
        httpOnly:true, //for security
        sameSite:"strict",
        secure:process.env.NODE_ENV !== 'development',
    });

    return token; // send data to user
}

module.exports = generateToken

