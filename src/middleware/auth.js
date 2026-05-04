import jwt from 'jsonwebtoken'
import { apperror } from '../utils/apperror.js'


export const auth = async(req,res,next)=>{
 jwt.verify(req.header('token'),process.env.JWT_KEY,(err,decoded)=>{

    if (err) return next(new apperror(err,401))
req.user = decoded
next()

})
}