import express from 'express'
import { signup, verify ,signin} from './user.controller.js'
import { checkemail } from '../../middleware/checkemailexist.js'
import { validation } from '../../middleware/validate.js'
import { signinvalidationschema, signupvalidationschema } from './user.validation.js'
const userrouter = express.Router()



userrouter.post('/signup',validation(signupvalidationschema),checkemail,signup)
userrouter.post('/signin',validation(signinvalidationschema),signin)

userrouter.get('/verify/:token',verify)



export default userrouter