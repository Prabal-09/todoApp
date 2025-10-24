// instance of express
const express = require('express');
const router = express.Router();

const {newPost} =require("../controllers/newPost");
const {updatePost} =require("../controllers/updatePost");
const {deletePost} =require("../controllers/deletePost");
const {getPost,getPostById} =require("../controllers/getPost");

router.post("/newPost",newPost);
router.put("/updatePost/:id",updatePost);
router.delete("/deletePost/:id",deletePost);
router.get("/getPost",getPost);
router.get("/getPost/:id",getPostById);

module.exports = router;