const express = require("express")
const eventController = require("../controllers/event_controller")

const router = express.Router()

router.use(express.json())

router.get("/", eventController.allEvents)
router.get("/:id", eventController.getEventById)
router.post("/", eventController.createEvent)
router.put("/:id", eventController.updateEvent)
router.delete("/:id", eventController.deleteEvent)

module.exports = router