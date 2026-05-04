import { messagemodel } from "../../../database/models/message.model.js"
import { catcherror } from "../../middleware/catcherror.js"
import Qrcode from 'qrcode'




const addmsg = catcherror(async(req,res)=>{
    await messagemodel.insertMany(req.body)
   res.json({message:'sucsee'})
   
   
   
   }
   )

const getmsg = catcherror(async(req,res)=>{
    let messages = await messagemodel.find({recivedid:req.user.userid})
    res.json({message:"success",messages})
    
    }
    )

    const shareProfile = catcherror(async(req,res)=>{
   Qrcode.toDataURL('http://localhost:3000//message',(err,qr)=>{

    res.send(`<img src="${qr}"/>`)
   }) 
        
        
        }
        )

export{
    addmsg,
    getmsg,
    shareProfile
}