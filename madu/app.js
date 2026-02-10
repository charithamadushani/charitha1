/*const express =require("express");
const post =require("./post");

const app= express();

//app.use(express.json());

app.use("/api/post",post);

const port = 5000;
app.listen(port, () =>{
    console.log(`App is running on port ${port}`);
});*/

const express = require("express");
const post = require("./post");

const app = express();

// middleware to read JSON body
app.use(express.json());

app.use("/api/post", post);

const port = 5000;
app.listen(port, () => {
  console.log(`✅ App is running on port ${port}`);
});
