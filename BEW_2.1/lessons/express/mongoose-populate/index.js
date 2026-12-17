require("dotenv").config()

const express = require("express")
const mongoose = require("mongoose")
const Blog = require("./models/Blog")
const Comment = require("./models/Comments")

const app = express()
const PORT = 3000

const getAllBlogs = async () => {
    const blogPost = await Blog.findById("6b23620d17de224fd9fdf16b").populate("comments")
    console.log(blogPost)
}

const saveNewBlogError = async () => {
    const newBlogWithError = new Blog({
        title: 123,
        // author: "tester"
    })
    newBlogWithError
        .save()
        .then(() => console.log("Blog post saved!"))
        .catch((e) => console.log(e))
}

const findBlogWithError = async () => {
    try {
        const blogWithError = await Blog.findOne({ title: "Non-existent Article" })
        console.log(blogWithError)
    } catch (err) {
        console.log(err)
    }
}

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB connected")
        app.listen(PORT, async () => {
            getAllBlogs()
            // saveNewBlogError()
            // findBlogWithError()
            console.log(`Server is running at http://localhost:${PORT}`)
        })
    })
    .catch((e) => console.log(e))