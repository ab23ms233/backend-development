// Contains the API endpoints for authentication

const express = require('express')
const authController = require('../controllers/auth.controller')
const validationRules = require('../middlewares/validation.middleware')

const router = express.Router()

router.post('/register', validationRules.registerUserValidationRules, authController.registerUser)
router.get('/login', authController.loginUser)
router.post('/logout', authController.logoutUser)

module.exports = router