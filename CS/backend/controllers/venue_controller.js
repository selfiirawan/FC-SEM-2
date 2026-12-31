const Venue = require("../models/Venue")
const Event = require("../models/Event")

exports.allVenues = async (req, res) => {
    try {
        const venues = await Venue.find()
        res.json(venues)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
    
}

exports.getVenueById = async (req, res) => {
    try {
        const venueId = req.params.id
        const venue = await Venue.findById(venueId)

        if (!venue) {
            return res.status(404).json({ error: "Venue not found" })
        }
        res.status(200).json(venue)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}


exports.createVenue = async (req, res) => {
    try {
        const newVenue = new Venue(req.body)
        await newVenue.save()

        res.status(201).json(newVenue)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

exports.updateVenue = async (req, res) => {
    try {
        const venueId = req.params.id
        const venue = await Venue.findById(venueId)

        if (!venue) {
            return res.status(404).json({ error: "Venue not found" })
        }

        const { name, address, city, capacity } = req.body

        if (name !== undefined) venue.name = name
        if (address !== undefined) venue.address = address
        if (city !== undefined) venue.city = city
        if (capacity !== undefined) venue.capacity = capacity

        await venue.save()
        res.json(venue)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

exports.deleteVenue = async (req, res) => {
    try {
        const hasEvent = await Event.exists({ venue: req.params.id })
        if (hasEvent) {
            return res.status(400).json({ error: "This venue still has events" })
        }

        const deletedVenue = await Venue.findByIdAndDelete(req.params.id)
        if (!deletedVenue) {
            return res.status(404).json({ error: "Venue not found" })
        }

        const response = {
            message: "Venue deleted",
            deletedVenue: deletedVenue
        }

        res.json(response)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}