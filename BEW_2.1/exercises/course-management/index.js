require("dotenv").config()
const express = require("express")
const mongoose = require("mongoose")

const courseRoutes = require("./routes/course_routes")
const instructorRoutes = require("./routes/instructor_routes")

const app = express()
const PORT = 3000

app.use('/instructor', instructorRoutes)
app.use('/course', courseRoutes)

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB connected")
        app.listen(PORT, async () => console.log(`Server is running at http://localhost:${PORT}`))
    })
    .catch((e) => console.log(e))