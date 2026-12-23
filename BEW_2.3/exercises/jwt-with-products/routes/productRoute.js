const express = require("express")
const controller = require("../controllers/productController")
const auth = require("../middlewares/auth")

const router = express.Router()

router.use(express.json())

router.get("/", auth, controller.allProducts)
router.get("/:id", auth, controller.getProductById)

module.exports = router