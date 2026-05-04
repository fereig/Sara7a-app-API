import mongoose from "mongoose";

const schema = new mongoose.Schema({
name:String,
email:String,
password:String,
age:{
type:Number,
min:[10,'too short age'],
max:[800,'too long age']

},
role:{
type:String,
enum:["user","admin"],
default:'user'
},
verifyemail:{
    type:Boolean,
    default:false
},
isactive:{
    type:Boolean,
    default:true
}

},{timstamps:true})


export const usermodel = mongoose.model('user',schema)