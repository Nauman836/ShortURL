const express = require("express");
const {connectMongoDb} = require("./connect");
const path = require("path");
const URL = require("./models/url")
const urlRoute = require("./routes/url")
const userRoute = require("./routes/user")
const staticRoute = require("./routes/staticRouter")
const cookieParser = require("cookie-parser");
const {restrictToLoggedInUserOnly, checkAuth} = require("./middlewares/auth")
const app = express();
const  port = 8001;

connectMongoDb("mongodb://127.0.0.1:27017/short-url")

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.use(express.json());
app.use(express.urlencoded({extended : false}));
app.use(cookieParser());

app.use("/url", restrictToLoggedInUserOnly, urlRoute)
app.use("/user", userRoute)
app.use("/", checkAuth, staticRoute)

app.listen(port, () => {
    console.log(`Sever Started At Port : ${port}`)
});