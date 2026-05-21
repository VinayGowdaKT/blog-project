const Comment = require("../models/Comment");
const Post = require("../models/Post");

exports.createComment = async (req,res)=>{

    try{

        const { content, post } = req.body;

        // Create comment
        const comment = await Comment.create({

            content,

            post,

            author:req.user.id
        });

        // Push comment ID into post
        await Post.findByIdAndUpdate(

            post,

            {
                $push:{
                    comments:comment._id
                }
            }

        );

        res.status(201).json(comment);

    }catch(err){

        console.log(err);

        res.status(400).json({
            error:err.message
        });

    }
};

//get comment
exports.getCommentsByPost = async ( req,res)=>{
    const comments = await Comment.find({post:req.params.postId});
    res.json(comments);
}

//detele comment
exports.deleteComment = async (req, res)=>{
    const comment = await Comment.findByIdAndDelete(req.params.id);
    res.json({message:'Comment deleted'});
}