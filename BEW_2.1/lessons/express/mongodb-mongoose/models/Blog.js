// long way
/*
const mongoose = require("mongoose")
const { Schema, model } = mongoose
*/

// shorter way
const { Schema, model } = require("mongoose");

// const blogSchema = new Schema({
//   title: String,
//   slug: String,
//   published: Boolean,
//   author: String,
//   content: String,
//   tags: [String],
//   createdAt: Date,
//   updatedAt: Date,
//   comments: [{ user: String, content: String, votes: Number }],
// });

const blogSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  slug: {
    type: String,
    required: true,
    lowercase: true,
  },
  published: {
    type: Boolean,
    default: false,
  },
  author: {
    type: String,
    required: true,
  },
  content: String,
  tags: [String],
  createdAt: {
    type: Date,
    default: () => Date.now(),
    immutable: true,
  },
  updatedAt: Date,
  comments: [
    {
      user: String,
      content: String,
      votes: Number,
    },
  ],
});

blogSchema.pre("save", async function() {
  this.updatedAt = Date.now();
});

const Blog = model("Blog", blogSchema);
module.exports = Blog;

// === REMEMBER ===
// - Schema is just a ruleset.
// - the one that actually interacts with ur database is the model
// =================

// =================================================================
// another way we can see this kind of code
// const mongoose = require("mongoose");

// const blogSchema = new mongoose.Schema({
//   title: String,
//   slug: String,
//   published: Boolean,
//   author: String,
//   content: String,
//   tags: [String],
//   createdAt: Date,
//   updatedAt: Date,
//   comments: [{ user: String, content: String, votes: Number }],
// });

// const Blog = mongoose.model("Blog", blogSchema);
// module.exports = Blog;
// =================================================================
