const User = require("../models/users")
const {v4: uuidv4} = require("uuid");
const {setUser} = require("../service/auth")


async function handleSignUp(req, res) {
    if(!req.body){
        res.status(400).json({error : "Empty Form"})
    }
    const {name, email, password} = req.body;
    await User.create({
        name : name,
        email : email,
        password : password,
    })
    res.render("home");
}

async function handleLogIn(req, res) {
    const {email, password} = req.body;
    const user = await User.findOne({email, password})

    if(!user){
        return res.render("login", {
            error : "Incorrect Email or Password"
        })
    }
    
    const token = setUser(user)
    res.cookie("uid", token);
    return res.redirect("/");
}

module.exports = {
    handleSignUp,
    handleLogIn
}