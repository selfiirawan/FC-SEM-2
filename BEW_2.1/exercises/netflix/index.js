require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const showsRoutes = require("./routes/shows_routes");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/shows", showsRoutes);

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () =>
      console.log(`Server is listening at http://localhost:${PORT}`),
    );
  })
  .catch((err) => console.log(err));
