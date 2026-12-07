const express = require("express")
const controller = require("../controllers/bookController")
const router = express.Router()

router.get("/", controller.getAllBooks)
router.get("/:id", controller.getBooksById)

module.exports = router