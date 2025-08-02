const postModel = require("../models/post.model")
const generateCaption = require("../service/ai.service")

async function createPostController(req, res) {
    const file = req.file
    console.log("File received:", file);

    const base64ImageFile = file.buffer.toString('base64');
    // console.log("Base64 Image File:", base64ImageFile);

    const caption = await generateCaption(base64ImageFile);
    res.json({
        message: "Post created successfully",
        caption: caption,
    })
}


module.exports = {
    createPostController
}