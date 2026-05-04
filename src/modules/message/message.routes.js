import express from 'express'
import { addmsg, getmsg, shareProfile } from './message.controllet.js'
import { auth } from '../../middleware/auth.js'
import { validation } from '../../middleware/validate.js'
import { addmsgvalidation } from './message.validation.js'

const messagerouter = express.Router()


messagerouter.post('/message',validation(addmsgvalidation),addmsg)
messagerouter.get('/message',auth,getmsg)
messagerouter.get('/shareProfile',shareProfile)





export default messagerouter