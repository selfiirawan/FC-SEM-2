require("dotenv").config()
const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const venue_route = require("./routes/venue_route")
const event_route = require("./routes/event_route")
const user_route = require("./routes/user_route")
const booking_route = require("./routes/booking_route")

const app = express()
const PORT = 3000

app.use(cors())

app.use("/venues", venue_route)
app.use("/events", event_route)
app.use("/user", user_route)
app.use("/bookings", booking_route)

app.use((req, res) => {
    res.status(404).json({ error: "Route not foun" })
})

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB connected")
        app.listen(PORT, () => console.log(`Server is running at http://localhost:${PORT}`))
    })
    .catch((e) => console.log(e))