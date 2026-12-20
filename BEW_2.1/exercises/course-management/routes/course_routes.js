const express = require("express")
const controller = require("../controllers/course-controller")

const router = express.Router()

router.use(express.json())

router.get("/", controller.getAllCourses)
router.get("/:id", controller.getCourseById)
router.post("/", controller.createCourse)
router.put("/:id", controller.updateCourse)
router.delete("/:id", controller.deleteCourse)

module.exports = router