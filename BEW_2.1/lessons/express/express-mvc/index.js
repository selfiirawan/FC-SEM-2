/*
    1. write import statement and create express app
    2. use imported router at root path ('/')
    3. declare port as variable
    4. start app .listen
*/

// step 1
const express = require("express")
const route = require("./routes/route")
const app = express()

// step 2
app.use("/", route)

// step 3 and 4
const port = 3000
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`)
})