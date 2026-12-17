const { Schema, model } = require("mongoose")

const BlogSchema = new Schema({
    title: String,
    author: {
        type: String,
        required: true
    },
    content: String,
    comments: [{
        type: Schema.Types.ObjectId,
        ref: "Comment"
    }]
})

// === Mongoose Hooks ===
// before - pre
BlogSchema.pre("save", function() {
    console.log("A new blog is ABOUT to be saved")
})

// after - post 
BlogSchema.post("save", function(doc) {
    console.log("A new blog HAS BEEN saved")
})

const Blog = model("Blog", BlogSchema)

module.exports = Blog