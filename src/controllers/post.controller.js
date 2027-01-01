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
    const data = await postModel
    .find()
    .limit(10)
    .populate("artists", "username artist")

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
    const albums = await albumModel
    .find()
    .limit(10)
    .select("title artist")
    .populate("artist", "username email")

    res.status(200).json({
        message: "Albums fetched successfully",
        albums: albums
    })
}

async function getAlbumById(req, res) {
    const albumId = req.params.albumId

    const album = await albumModel.findById(albumId).populate("musics")

    res.status(200).json({
        message: "Album fetched successfully",
        album: album
    })
}

module.exports = { createPost, getPosts, createAlbum, getAlbums, getAlbumById }