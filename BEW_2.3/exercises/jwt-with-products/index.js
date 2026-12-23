const express = require("express")
const userRoute = require("./routes/userRoute")
const productRoute = require("./routes/productRoute")
const mongoose = require("mongoose")
require("dotenv").config()

const app = express()
const PORT = 3000

app.use("/user", userRoute)
app.use("/product", productRoute)

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB connected")
        app.listen(PORT, () => {
            console.log(`Server is running at http://localhost:${PORT}`)
        })
    })
    .catch(e => console.log(e))