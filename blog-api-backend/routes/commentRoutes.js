const express = require("express");

const router = express.Router();

const authMiddleware = require(
    "../middleware/authMiddleware"
);

const {

    createComment,
    getCommentsByPost

} = require("../controllers/commentController");


// Create Comment
router.post(
    "/",
    authMiddleware,
    createComment
);


// Get Comments by Post
router.get(
    "/:postId",
    getCommentsByPost
);

module.exports = router;