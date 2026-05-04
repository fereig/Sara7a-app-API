

import mongoose from "mongoose";

const schema = new mongoose.Schema({

title:String,
image:String




},{timestamps:true})

schema.post('init',function(doc){

doc.image = process.env.BASE_URL + doc.image

})

export const photmodel = mongoose.model('photo',schema)