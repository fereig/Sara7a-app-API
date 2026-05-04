import { apperror } from "../utils/apperror.js"

export const validation =(schema)=>{

return async(req,res,next)=>{
const {error} = schema.validate(req.body , { abortEarly : false })
console.log(error)
if(!error)
    {next()} 
else{

let errmsg = []
error.details.forEach((val)=>{

errmsg.push(val.message)
})

next(new apperror (errmsg,401))
}
}

} 