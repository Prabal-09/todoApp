//import the mongoose model
const Post = require('../models/Post');

//define route handler
exports.getPost = async(req,res)=>{
    try {
        // fetch all todos item from db
        const posts = await Post.find({});

        res.status(200)
        .json({
            success:true,
            data:posts,
            message:'Entire Posts database was fetched'
        })
    }
    catch(err) {
        console.error(err);
        console.log(err);
        res.status(500)
        .json({
            success:false,
            data:'error:cannot fetch DATAs',
            message:err.message,
        })
    }
}

exports.getPostById = async(req,res)=>{
    try {
        // fetch todo items based on token id
        const id = req.params.id; 
        const post = await Post.findById({_id: id});

        // data for given id not found
        if(!post){
            return res.status(404).json({
                success:false,
                message:`no data found for id(${id})`
            })
        }

        // response for data found succesful
        res.status(200)
        .json({
            success:true,
            data:post,
            message:`blog for id(${id}) data successfully fetched`
        })
    }
    catch(err) {
        console.error(err);
        console.log(err);
        res.status(500)
        .json({
            success:false,
            data:`error:cannot fetch DATA for id(${id})`,
            message:err.message,
        })
    }
}