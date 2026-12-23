const express = require("express")
const controller = require("../controllers/userController")
const auth = require("../middlewares/auth")

const router = express.Router()

router.get("/me", auth, controller.me)

router.use(express.json())

router.post("/register", controller.register)
router.post("/login", controller.login)

module.exports = router