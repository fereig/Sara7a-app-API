
import joi from "joi"


 const signupvalidationschema = joi.object({

name:joi.string().min(2).max(20).required(),
email:joi.string().email().required(),
password:joi.string().pattern(/^[A-Z][a-z0-9#@]{8,30}$/),
rePassword:joi.valid(joi.ref('password')).required(),
age:joi.number().integer().min(2).max(80).required()




})


const signinvalidationschema = joi.object({

    
    email:joi.string().email().required(),
    password:joi.string().pattern(/^[A-Z][a-z0-9#@]{8,30}$/)

    
    
    
    })


export {
    signupvalidationschema,
    signinvalidationschema
}