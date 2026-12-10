const mongoose = require("mongoose")

mongoose
    .connect("mongodb+srv://selfi_db_user:8aHQXcHQllwqIfdQ@b19-selfi.ood2nx4.mongodb.net/")
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err))