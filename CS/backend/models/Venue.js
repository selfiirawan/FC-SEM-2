const { Schema, model } = require("mongoose")

const venueSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    capacity: {
        type: Number,
        required: true,
        min: 1
    }
})

const Venue = model("Venue", venueSchema)
module.exports = Venue