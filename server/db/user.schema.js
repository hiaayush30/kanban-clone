const mongoose = require("mongoose");


const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
        lowercase:true
    },
    password:{
        type:String,
        required:true
    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    boardIds:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"objectid"
    }]
},{timestamps:true})

export const User = mongoose.model("user",userSchema);