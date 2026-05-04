import mongoose from "mongoose";

const schema = new mongoose.Schema({
message:String,
recivedid:mongoose.Types.ObjectId


},{timstamps:true})


export const messagemodel = mongoose.model('message',schema)