//import the mongoose model
const Post = require('../models/Post');


exports.deletePost = async(req,res)=>{
    try {
        const {id} = req.params; 
        const post = await Post.findByIdAndDelete({_id: id});
        
        // data for given id not found
        if(!post){
            return res.status(404).json({
                success:false,
                message:`no data found at ID:${id}`
            })
        }

        // response for data found succesful
        res.status(200)
        .json({
            success:true,
            data:post,
            message:`blog deleted`
        })
    }
    catch(err) {
        console.error(err);
        console.log(err);
        res.status(500)
        .json({
            success:false,
            data:'internal server error',
            message:err.message,
        })
    }
}
