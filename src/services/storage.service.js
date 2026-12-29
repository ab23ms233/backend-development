// Setup imagekit

const { ImageKit } = require('@imagekit/nodejs')

const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})

// Upload a file to ImageKit
async function uploadFile(buffer) {
    const result = await imagekit.files.upload({
        file: buffer.toString("base64"),
        fileName: "image_" + Date.now()
    })

    return result
}

module.exports = uploadFile

