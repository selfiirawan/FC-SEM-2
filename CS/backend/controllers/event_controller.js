const Event = require("../models/Event")
const Venue = require("../models/Venue")
const Booking = require("../models/Booking")

exports.allEvents = async (req, res) => {
    try {
        const { category, venue, from, to } = req.query

        const requestQuery = {}

        if (category !== undefined) requestQuery.category = category
        if (venue !== undefined) requestQuery.venue = venue

        if (from !== undefined || to !== undefined) {
            requestQuery.date = {}
            if (from !== undefined) requestQuery.date.$gte = from
            if (to !== undefined) requestQuery.date.$lte = to
        }

        const events = await Event.find(requestQuery).populate("venue")
        res.json(events)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
    
}

exports.getEventById = async (req, res) => {
    try {
        const eventId = req.params.id
        const event = await Event.findById(eventId).populate("venue")

        if (!event) {
            return res.status(404).json({ error: "Event not found" })
        }
        res.json(event)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

exports.createEvent = async (req, res) => {
    try {
        const venue = await Venue.findById(req.body.venue)
        if (!venue) {
            return res.status(404).json({ error: "Venue not found" })
        }

        const newEvent = new Event(req.body)
        await newEvent.save()
        res.status(201).json(newEvent)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

exports.updateEvent = async (req, res) => {
    try {
        // 1. check venue  
        if (req.body.venue !== undefined) {
            const venue = await Venue.findById(req.body.venue)
            if (!venue) {
                return res.status(404).json({ error: "Venue not found" })
            }
        }

        // 2. update event 
        const event = await Event.findByIdAndUpdate(
            req.params.id,
            req.body,
            { returnDocument: 'after', runValidators: true }
        )

        // 3. check event existence
        if (!event) {
            return res.status(404).json({ error: "Event not found" })
        }

        res.json(event)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

exports.deleteEvent = async (req, res) => {
    try {
        const deletedEvent = await Event.findByIdAndDelete(req.params.id)
        if (!deletedEvent) {
            return res.status(404).json({ error: "Event not found"})
        }

        await Booking.deleteMany({ event: deletedEvent._id })

        const response = {
            message: "Event deleted",
            deletedEvent: deletedEvent
        }

        res.json(response)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}