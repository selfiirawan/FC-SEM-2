const express = require("express")
const userController = require("../controllers/user_controller")
const auth = require("../middlewares/auth")

const router = express.Router()

router.get("/me", auth, userController.me)

router.use(express.json())

router.post("/register", userController.register)
router.post("/login", userController.login)

module.exports = router