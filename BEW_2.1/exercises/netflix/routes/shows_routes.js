const express = require("express")
const showsControllers = require("../controllers/showsController")

const router = express.Router()

router.use(express.json())

router.post("/", showsControllers.addNewShow)
router.put("/:id", showsControllers.updateShow)
router.delete("/:id", showsControllers.deleteShow)

module.exports = router