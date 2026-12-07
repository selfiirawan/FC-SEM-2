const express = require("express")
const product_controller = require("../controllers/product_controller")

const router = express.Router()

router.get("/", product_controller.getAllProducts)
router.get("/:id", product_controller.getProductById)
router.post("/", product_controller.addNewProduct)
router.put("/:id", product_controller.updateProduct)
router.delete("/:id", product_controller.deleteProduct)

module.exports = router