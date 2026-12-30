const express = require("express")
const bookingController = require("../controllers/booking_controller")
const auth = require("../middlewares/auth")

const router = express.Router()

router.use(express.json())

router.get("/", auth, bookingController.allBookings)
router.get("/:id", auth, bookingController.getBookingById)
router.post("/", auth, bookingController.createBooking)
router.put("/:id", auth, bookingController.updateBooking)
router.delete("/:id", auth, bookingController.deleteBooking)

module.exports = router