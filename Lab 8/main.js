const express = require("express")
const app = express()

const post1 = {
    id: "1",
    title: "Post 1",
    content: "This is post 1"
}

const post2 = {
    id: "2",
    title: "Post 2",
    content: "This is post 2"
}

const comment1 = {
    id: "3",
    parentid: "1",
    content: "comment 1"
}

const comment2 = {
    id: "4",
    parentid: "2",
    content: "comment 2"
}

let id_counter = 5

let posts = [post1, post2]
let comments = [comment1, comment2]

app.use(express.json())

app.get("/posts", (req, res) => {
    res.status(200).json(posts)
})

app.get("/posts/:id", (req, res) => {
    const result = posts.find(x => x.id == req.params.id)
    if (result == null)
    {
        res.status(404).send()
    } else {
        res.status(200).json(result)
    }
})

app.get("/posts/:id/comments", (req, res) => {
    if(!posts.some(x => x.id == req.params.id))
    {
        res.status(404).send()
    } else {
        const result = comments.filter(x => x.parentid == req.params.id)
        res.status(200).json(result)   
    }
})

app.put("/posts/:id", (req, res) => {
    const index = posts.findIndex(x => x.id == req.params.id) 
    if (index == -1)
    {
        res.status(404).send()
    } else {
        posts[index] = req.body
        res.status(200).json({ message: "successfully edited post."})
    }
})

app.delete("/posts/:id", (req, res) => {
    const index = posts.findIndex(x => x.id == req.params.id)
    if(index == -1)
    {
        res.status(404).send()
    } else {
        posts = posts.filter(x => x.id != req.params.id)
        comments = comments.filter(x => x.parentid != req.params.id)
        res.status(200).json({ message: "successfully deleted post."})
    }
})

app.post("/posts", (req, res) => {
    posts.push({id: id_counter.toString(), title: req.body.title, content: req.body.content})
    id_counter = id_counter + 1
    res.status(200).send()
})

app.post("/posts/:id/comments", (req, res) =>
{
    if(!posts.some(x => x.id == req.params.id))
    {
        res.status(404).send()
    } else {
        comments.push({id: id_counter.toString(), parentid: req.params.id, content: req.body.content})
        id_counter = id_counter + 1
        res.status(200).json({ message: "successfully added comment."})
    }
})

app.listen(3000, () => {
    console.log("Server running on localhost:3000")
})