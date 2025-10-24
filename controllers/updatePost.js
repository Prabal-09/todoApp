// import the Post mongoose model
const Post = require("../models/Post");

exports.updatePost = async(req,res)=>{
    try{
        const {id} = req.params;
        const {title,content,author}=req.body;
        const post = await Post.findByIdAndUpdate({_id:id},{title,content,author,updatedAt:Date.now()});
        res.status(200).json(
            {
                success:true,
                data:post,
                message:`post updated for id- ${id}`
            }
        );
    }
    catch(err){
        console.error(err);
        console.log(err);
        res.status(500)
        .json({
            success:false,
            data:'failed to update',
            message:err.message,
        });
    }
};