const { Schema, model } = require("mongoose")

const bookingSchema = new Schema({
    event: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "Event"
    },
    user: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "User"
    },
    tickets: {
        type: Number,
        required: true,
        min: 1,
        max: 10
    }
})

const Booking = model("Booking", bookingSchema)
module.exports = Booking