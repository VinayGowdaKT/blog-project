const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
    createPost,
    getAllPosts,
    getPostById,
    updatePost,
    deletePost
} = require ("../controllers/postControllers");

router.post("/", authMiddleware, createPost);
//create
router.post("/",createPost);
//get all posts
router.get("/",getAllPosts);
//get by id
router.get("/:id",getPostById);
//update post
router.put("/:id",updatePost);
//delete post
router.delete("/:id",deletePost);

module.exports = router;