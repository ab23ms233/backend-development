// Contains the API endpoints for posting

const express = require('express')
const multer = require('multer')
const authMiddleware = require('../middlewares/auth.middleware')
const postController = require('../controllers/post.controller')

const router = express.Router()

// To understand FILE type data
const upload = multer({
    storage: multer.memoryStorage()
})

router.post('/create-post', authMiddleware.authArtist, upload.single("image"), postController.createPost)
router.post('/create-album', authMiddleware.authArtist, postController.createAlbum)

router.get('/', postController.getPosts)
router.get('/albums', postController.getAlbums)
router.get('/albums/:albumId', postController.getAlbumById)

module.exports = router