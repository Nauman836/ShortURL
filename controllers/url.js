const URL = require("../models/url");
const { nanoid } = require("nanoid");

async function handleCreateShortId(req, res) {
    const body = req.body;
    if (!body.url) {
        res.status(400).json({ error: "URL is required" });
    }
    const shortId = nanoid(8);
    await URL.create({
        shortId: shortId,
        redirectURL: body.url,
        createdBy : req.user.id,
        visitHistory: [],
    })
    return res.render("home", { id: shortId })
}

async function handleRedirectToURL(req, res) {
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate(
        {
        shortId,
    },
    {$push : {
        visitHistory : {timestamp : Date.now()}
    }}
)
    res.redirect(entry.redirectURL);
}

module.exports = {
    handleCreateShortId,
    handleRedirectToURL
}