const express = require("express")
const eventController = require("../controllers/event_controller")
const auth = require("../middlewares/auth")
const admin = require("../middlewares/admin")

const router = express.Router()

router.use(express.json())

router.get("/", eventController.allEvents)
router.get("/:id", eventController.getEventById)
router.post("/", auth, admin, eventController.createEvent)
router.put("/:id", auth, admin, eventController.updateEvent)
router.delete("/:id", auth, admin, eventController.deleteEvent)

module.exports = router