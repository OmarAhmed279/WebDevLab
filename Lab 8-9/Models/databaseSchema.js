const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    id: { type: String, required: true },
    title: { type: String, required: true },
    content: { type: String, required: true }
});

const commentSchema = new mongoose.Schema({
    id: { type: String, required: true },
    parentid: { type: String, required: true },
    content: { type: String, required: true }
});

const Post = mongoose.model('Post', postSchema);
const Comment = mongoose.model('Comment', commentSchema);

module.exports = { Post, Comment };

