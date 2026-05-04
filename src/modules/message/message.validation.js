import joi from 'joi'
 const addmsgvalidation =  joi.object({

massage:joi.string().min(5).max(200).required(),
recivedid:joi.string().hex().length(24)







})




export{
    addmsgvalidation
}