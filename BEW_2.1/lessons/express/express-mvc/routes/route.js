const express = require("express") // import express package
const router = express.Router() // create express router variable
const controller = require("../controllers/controller")

router.get("/", controller.homePage)
router.get("/about", controller.aboutPage)

module.exports = router