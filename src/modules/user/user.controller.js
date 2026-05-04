import { usermodel } from "../../../database/models/user.model.js"
import { sendemail } from "../../email/sendemail.js"
import jwt from "jsonwebtoken"
import bycrbt from "bcrypt"
import { catcherror } from "../../middleware/catcherror.js"
import { apperror } from "../../utils/apperror.js"




const signup = catcherror(async(req,res)=>{
    

    await usermodel.insertMany(req.body)
     sendemail(req.body.email)
    res.json({message:'success'})
    
    }
    )

const signin = catcherror(async(req,res,next)=>{
    
    let user = await usermodel.findOne({email:req.body.email})
    
    if(user&& bycrbt.compareSync(req.body.password,user.password)){
    
    let token =jwt.sign({userid:user._id},process.env.JWT_KEY)
    return res.json({message:'success',token})
    
    }
    
next( new apperror('incorrect email or password'),401)    
    })

const verify = catcherror(async(req,res,next)=>{
    jwt.verify(req.params.token,process.env.JWT_KEY, async(err,decoded) => {
if(err) return next(new apperror(err,401))

await usermodel.findOneAndUpdate({ email:decoded.email} , {verifyemail:true})
res.json({message:'success'})


    })

}
)



export{
    signup,
    verify,
    signin
}