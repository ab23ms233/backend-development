// Contains the functions each of the APIs will use for posting

const postModel = require('../models/post.model')
const albumModel = require('../models/album.model')

const uploadFile = require('../services/storage.service')
const jwt = require('jsonwebtoken')

async function createPost(req, res) {
    // Upload file to ImageKit
    const result = await uploadFile(req.file.buffer)
    
    // Create a post in DB
    const post = await postModel.create({
        image_url: result.url,
        caption: req.body.caption,
        user: req.user.id
    })

    // Send response
    res.status(201).json({
        message: "Post created successfully",
        post: post
    })
}

async function getPosts(req, res) {
    const data = await postModel.find()

    res.status(200).json({
        message: "Posts fetched succesfully",
        posts: data
    })
}

async function createAlbum(req, res) {
    const { title, musics } = req.body

    const album = albumModel.create({
        title: title,
        musics: musics,
        user: req.user.id
    })

    res.status(201).json({
        message: "Album created successfully",
        album: album
    })
}

async function getAlbums(req, res) {
    
}
module.exports = { createPost, getPosts, createAlbum }