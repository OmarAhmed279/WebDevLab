const express = require("express")
const app = express()

const mainRouter = require('./routes/mainRouter')

const mongoose = require('mongoose')
const uri = 'mongodb+srv://omarahemd2005_db_user:jt6uJtAX5X92kl8T@bludditdev.xq6pzxe.mongodb.net/BludditDb'

const posts = require('./Models/databaseSchema').Post
const comments = require('./Models/databaseSchema').Comment

const databaseConnect = async () => {
    try {
        await mongoose.connect(uri)
        console.log('Connected to MongoDB')
    } catch (error) {
        console.error('Error connecting to MongoDB:', error)
    }
}

databaseConnect()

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

app.use(express.json())

app.use(mainRouter)

app.listen(3000, () => {
    console.log("Server running on localhost:3000")
})