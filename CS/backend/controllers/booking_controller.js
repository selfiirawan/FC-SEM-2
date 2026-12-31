const Booking = require("../models/Booking")
const Event = require("../models/Event")

exports.allBookings = async (req, res) => {
    try {
        let requestQuery = {}

        if (req.user.role !== 'admin') {
            requestQuery.user = req.user._id
        }

        const bookings = await Booking.find(requestQuery)
            .populate({ path: "event", populate: { path: "venue" } })
            .populate("user")

        res.json(bookings)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

exports.getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate({ path: "event", populate: { path: "venue" } })
            .populate("user", "name email")

        if (!booking) {
            return res.status(404).json({ error: "Booking not found" })
        }

        if (req.user.role !== 'admin' && !booking.user.equals(req.user._id)) {
            return res.status(403).json({ error: "This is not your booking" })
        }

        res.json(booking)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

exports.createBooking = async (req, res) => {
    try {
        const event = await Event.findById(req.body.event)
        if (!event) {
            return res.status(404).json({ error: "Event not found" })
        }

        if (event.date < new Date()) {
            return res.status(400).json({ error: "This event is already over" })
        }

        const newBooking = new Booking({
            event: req.body.event,
            user: req.user._id,
            tickets: req.body.tickets
        })

        await newBooking.save()
        res.status(201).json(newBooking)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

exports.updateBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
        if (!booking) {
            return res.status(404).json({ error: "Booking not found" })
        }

        if (!booking.user.equals(req.user._id)) {
            return res.status(403).json({ error: "This is not your booking" })
        }

        const { tickets } = req.body
        if (tickets !== undefined) booking.tickets = tickets

        await booking.save()
        res.json(booking)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

exports.deleteBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
        if (!booking) {
            return res.status(404).json({ error: "Booking not found" })
        }

        if (req.user.role !== 'admin' && !booking.user.equals(req.user._id)) {
            return res.status(403).json({ error: "This is not your booking" })
        }

        await booking.deleteOne()
        res.json({ message: "Booking deleted", deletedBooking: booking })
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}
