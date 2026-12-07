const express = require("express")
const router = express.Router()
const controller = require("../controllers/authorController")

router.get("/", controller.getAllAuthors)
router.get("/:id", controller.getAuthorById)

module.exports = router