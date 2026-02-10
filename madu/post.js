const express = require("express");
const connectToDatabase = require("./connection");
const {mongoose} = require("mongoose");

//const express = require("express");

const router = express.Router();

const postSchema = new mongoose.Schema({
    posttitle: { type: String, required: true},
    postContent: String,
    url: String,
});


const post= mongoose.model ("post", postSchema);

router.get("/hello", (req,res) => {
    console.log("hello");
    res.send("hello");
});


router.get("/printMessage", async (req,res) =>{
    console.profile();
    let count=1;
    for (let x=0; x<1000; ++x){
        count += Math.sqrt(count * 3);
    }
});

router.post("/addPost", async (req, res) =>{
    try{
        console.log("hi");

        await connectToDatabase();
        const newPost = new post(req.body);
        console.log(req.body);

        await newPost.save();
        res.send({ newPost});
    } catch (error) {
        console.error(err);
        throw error;
    }
});
router.get ("/getPasByID/:id", async (req,res) =>{
    try{
        await connectToDatabase();
        console.log(req.params.id);

        post.find({_id: req.params.id }).then((posts) =>{
            res.json({ posts});

        });
        
    } catch (error) {
        res.status(500).json({ error:"Failed to Retrieve your data"});
        throw error;
    }

});

router.put ("/putid/:id", async (req,res) =>{
    try{
        await connectToDatabase();
        console.log(req.params.id);

        post.find({_id: req.params.id }).then((posts) =>{
            res.json({ posts});

        });
        
    } catch (error) {
        res.status(500).json({ error:"Failed to Retrieve your data"});
        throw error;
    }

});


module.exports = router;