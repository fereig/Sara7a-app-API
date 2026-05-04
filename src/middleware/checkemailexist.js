import { usermodel } from "../../database/models/user.model.js"

import bcrypt from 'bcrypt'


export const checkemail = async(req,res,next)=>{
let user = await usermodel.findOne({email:req.body.email})
if(user) return res.json({message:"email already exist"})
req.body.password = bcrypt.hashSync(req.body.password,8)
next()


}