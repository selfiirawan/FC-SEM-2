const express = require('express');
const app = express()

const bookRouter = require("./routes/book-routes")
const authorRouter = require("./routes/author-routes")
const reviewRouter = require("./routes/review-routes")

// Your routing and controller code goes here
app.use("/books", bookRouter)
app.use("/authors", authorRouter)
app.use("/reviews", reviewRouter)

const port = 3000
app.listen(port, () => {
  console.log(`Bookstore app is running at http://localhost:${port}`);
});