const mongoose=require('mongoose');

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    phoneNumber:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:['Admin','Boss','Worker'],
        default:'Worker'
    }
},{timestamps:true})

const User=mongoose.model('User',userSchema);

module.exports=User;