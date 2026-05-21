const Post = require('../models/Post');

//Create a new post
exports.createPost = async (req, res) => {

    try {

        const { title, content } = req.body;

        const post = await Post.create({
            title,
            content,
            author: req.user.id
        });

        res.status(201).json(post);

    } catch (err) {

        res.status(400).json({
            error: err.message
        });

    }
}
//Get all posts
exports.getAllPosts = async (req, res) => {

    try {

        // Get query parameters
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;
        const search = req.query.search || "";

        // Calculate how many posts to skip
        const skip = (page - 1) * limit;

        // Search condition
        const searchFilter = {
            title: { $regex: search, $options: "i" }
        };

        // Count total matching posts
        const totalPosts = await Post.countDocuments(searchFilter);

        // Fetch paginated posts
        const posts = await Post.find(searchFilter)
            .populate("author", "username")
            .populate({
                path: "comments",
                populate: {
                    path: "author",
                    select: "username"
                }
            })
            .skip(skip)
            .limit(limit);

        // Response
        res.status(200).json({
            page,
            limit,
            totalPosts,
            totalPages: Math.ceil(totalPosts / limit),
            posts
        });

    } catch (err) {

        res.status(400).json({
            error: err.message
        });

    }

}

//Get post by id
exports.getPostById = async (req, res) => {
    const post = await Post.findById(req.params.id).populate('author');
    if (!post) {
        return res.status(404).json({ message: 'post not found' });
    }
    res.status(200).json(post);
}

//Update ths post
exports.updatePost = async (req, res) => {
    const post = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!post) {
        return res.status(404).json({ message: 'post not found' });
    }
    res.json(post);
}

//detele post
exports.deletePost = async (req, res) => {
    const post = await Post.findByIdAndDelete(req.params.id);
    res.json({ message: 'Post Deleted' });
}