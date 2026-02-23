const jwt = require('jsonwebtoken');

const  auth =  (req, res, next)=>{
    const authHeaders =  req.headers['authorization'];
    if(!authHeaders){
        return res.status(404).json({
            message: "token not found!"
        })
    }
    const  token = authHeaders.split(' ')[1];
    try {
        const  decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userInfo = decoded;
        next()
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

module.exports = auth;