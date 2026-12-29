const express = require('express')
const router = express.Router()
const { Post, Comment } = require('../Models/databaseSchema')

let id_counter = 5

router.get("/posts", async (req, res) => {
    try {
        const result = await Post.find()
        res.status(200).json(result)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

router.get("/posts/:id", async (req, res) => {
    try {
        const result = await Post.findOne({ id: req.params.id })
        if (!result) {
            return res.status(404).send()
        }
        res.status(200).json(result)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

router.get("/posts/:id/comments", async (req, res) => {
    try {
        const post = await Post.findOne({ id: req.params.id })
        if (!post) {
            return res.status(404).send()
        }
        const result = await Comment.find({ parentid: req.params.id })
        res.status(200).json(result)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

router.put("/posts/:id", async (req, res) => {
    try {
        const updatedPost = await Post.findOneAndUpdate(
            { id: req.params.id },
            { title: req.body.title, content: req.body.content },
            { new: true, runValidators: true }
        )
        if (!updatedPost) {
            return res.status(404).send()
        }
        res.status(200).json({ message: "successfully edited post." })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

router.delete("/posts/:id", async (req, res) => {
    try {
        const deletedPost = await Post.findOneAndDelete({ id: req.params.id })
        if (!deletedPost) {
            return res.status(404).send()
        }
        await Comment.deleteOne({ parentid: req.params.id })
        res.status(200).json({ message: "successfully deleted post." })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

router.post("/posts", async (req, res) => {
    try {
        const newPost = new Post({
            id: id_counter.toString(),
            title: req.body.title,
            content: req.body.content
        })
        await newPost.save()
        id_counter = id_counter + 1
        res.status(200).json(newPost)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})

router.post("/posts/:id/comments", async (req, res) => {
    try {
        const post = await Post.findOne({ id: req.params.id })
        if (!post) {
            return res.status(404).send()
        }
        const newComment = new Comment({
            id: id_counter.toString(),
            parentid: req.params.id,
            content: req.body.content
        })
        await newComment.save()
        id_counter = id_counter + 1
        res.status(200).json({ message: "successfully added comment." })
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})

router.get("/api/health", (req, res) => {
    res.status(200).json({ status: "ok" })
})

module.exports = router;