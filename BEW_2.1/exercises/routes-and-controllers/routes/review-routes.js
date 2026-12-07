const express = require("express")
const router = express.Router()
const controller = require("../controllers/reviewController")

router.get("/", controller.getAllReviews)
router.get("/:id", controller.getReviewById)

module.exports = router