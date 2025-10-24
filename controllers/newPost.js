// import the Post mongoose model
const Post = require("../models/Post");

exports.newPost = async(req,res)=>{
    try{
        const {title,content,author}=req.body;
        const response = await Post.create({title,content,author});
        res.status(200).json(
            {
                success:true,
                data:response,
                message:'Posted ✅'
            }
        );
    }
    catch(err){
        console.error(err);
        console.log(err);
        res.status(500)
        .json({
            success:false,
            data:'internal server error',
            message:err.message,
        });
    }
};