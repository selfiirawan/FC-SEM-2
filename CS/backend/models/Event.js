const { Schema, model } = require("mongoose")

const eventSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    category: {
        type: String,
        required: true,
        enum: ["Music", "Tech", "Sports", "Arts", "Food", "Workshop"]
    },
    date: {
        type: Date,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    venue: {
        type: Schema.Types.ObjectId,
        ref: "Venue",
        required: true
    }
})

const Event = model("Event", eventSchema)
module.exports = Event