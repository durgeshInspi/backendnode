import mongoose from "mongoose";


const userSchema=new mongoose.Schema({

    // baisic details
    name:{
        type:String,
        required:[true,"Please provide your name"],
        trime:true,
        
    },
    email:{
        type:String,
        required:[true,"Please provide your email"],
        unique:true,
        trime:true,

    },
    phone:{
        type:String,
        required:[true,"Please provide your phone number"],
        unique:true,
        trime:true,
    },
    gender:{
        type:String,
        enum:["male","female","other"],
    }
},{
    timestamps:true,

});


const User=mongoose.model("User",userSchema);

export default User;