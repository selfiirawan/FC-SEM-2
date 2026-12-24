const express = require("express")
const controller = require("../controllers/productController")
const auth = require("../middlewares/auth")

const router = express.Router()

router.use(express.json())

router.get("/", auth, controller.allProducts)
router.get("/:id", auth, controller.getProductById)
router.post("/", controller.createProduct)
router.patch("/:id", controller.updateProduct)
router.delete("/:id", controller.deleteProduct)


module.exports = router