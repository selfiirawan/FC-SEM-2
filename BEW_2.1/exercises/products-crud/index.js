const express = require("express")
const app = express()

const product_routes = require("./routes/product_route")

app.use(express.json())

app.use("/products", product_routes)

const port = 3000
app.listen(port, () => {
    console.log(`Products API is hosted at http://localhost:${port}`)
})