require('dotenv').config()
const mongoose = require("mongoose");
const Blog = require("./models/Blog");

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

const saveNewBlog = async () => {
  const article = new Blog({
    title: "Awesome Post!",
    slug: "awesome-post",
    published: true,
    author: "Test Author",
    content: "This is the best post ever",
    tags: ["featured", "announcement"],
  });

  await article.save();
};

const getAllBlogs = async () => {
  const allArticles = await Blog.find({});
  console.log(allArticles);
};

const getFirstArticle = async () => {
  const firstArticle = await Blog.findOne({});
  console.log(firstArticle);
};

const getBlogById = async () => {
  const article = await Blog.findById("6b1a12f9d9002b5eab06b44f");
  console.log(article);
};

const updateBlog = async () => {
  const article = await Blog.findById("6b1a4553d9c229695f982d8d");
  article.author = "Updated Author";
  article.save();
  console.log(article);
};

const deleteBlog = async () => {
  const article = await Blog.findByIdAndDelete("6b1a12f9d9002b5eab06b44f");
  console.log(article);
};

const deleteManyBlogs = async () => {
  const deletedBlogs = await Blog.deleteMany({ title: "Awesome Post!" });
  console.log(deletedBlogs);
};

const createErrorBlog = async () => {
    const errorBlog = new Blog({
        title: "error error",   // comment to see the error
        slug: "This-is-a-new-post",
        author: "Morgan J"
    })
    await errorBlog.save()
    console.log(errorBlog)
}

// saveNewBlog();
// getAllBlogs()
// getFirstArticle();
// getBlogById()
// updateBlog()
// deleteBlog()
// deleteManyBlogs()
// createErrorBlog()