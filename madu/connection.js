const mongoose = require("mongoose");
const connectToDatabase = async () => {
    try{
        await mongoose.connect(

            "mongodb+srv://charitha:charitha@cluster0.iweoctv.mongodb.net/DOE",

        );
        console.log("connected to MongoDB Successfully");
    } catch (error) {
        console.error("Error Connecting to MongoDB", error);
        process.exit(1);
    }
};

module.exports =connectToDatabase; 

