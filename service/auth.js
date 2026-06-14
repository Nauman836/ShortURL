const jwt = require("jsonwebtoken");
const secretKey = "nc@123";

function setUser(user) {
    const payLoad = {
        id : user._id,
        email : user.email
    }
    return jwt.sign(payLoad, secretKey)
}

function getUser(token) {
    if(!token) return null;
    try{
        return jwt.verify(token, secretKey)
    } catch(error) {
        return null;
    }
}

module.exports = {
    setUser,
    getUser
}