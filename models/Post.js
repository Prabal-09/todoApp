const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
    {
        title:{
            type:String,
            required:true,
            maxLength:50,
        },
        content:{
            type:String, 
            required:true,
            required:true,
            maxLength:150,
        },
        author:{
            type:String, 
            required:true,
            required:true,
            maxLength:20,
        },
        createdAt:{
            type:Date,
            required:true,
            default:Date.now,
        },
        updatedAt:{
            type:Date,
            required:true,
            default:Date.now,
        }
    }
);

module.exports = mongoose.model("Post",postSchema);