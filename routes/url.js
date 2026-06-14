const express = require("express");
const {
    handleCreateShortId,
    handleRedirectToURL
} = require("../controllers/url")
const router = express.Router();

router.route("/")
.post(handleCreateShortId)

router.route("/:shortId")
.get(handleRedirectToURL)

module.exports = router;