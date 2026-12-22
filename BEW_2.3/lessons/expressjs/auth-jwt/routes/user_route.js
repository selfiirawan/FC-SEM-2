const express = require("express")
const userController = require("../controllers/user_controller")
const auth = require("../middlewares/auth")

const router = express.Router()

router.use(express.json())

// here you inject 2 functions into the route :
// 1. auth , 2. userController.me
router.get("/me", auth, userController.me)
// in this kind of case, 'auth' is the middleware and 'userController.me' is the next and final function
// inside auth (which is the default function inside auth.js), you use next() ...
// ... to trigger it and go to the next function, which is userController.me

router.post("/register", userController.register)
router.post("/login", userController.login)

module.exports = router