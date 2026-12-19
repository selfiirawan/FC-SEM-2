const express = require("express")
const controller = require("../controllers/instructor-controller")

const router = express.Router()

router.use(express.json())

router.get("/", controller.getInstructors)
router.get("/:id", controller.getInstructorById)
router.post("/", controller.addInstructor)
router.put("/:id", controller.updateInstructor)
router.delete("/:id", controller.deleteInstructor)

module.exports = router