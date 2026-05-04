
process.on('uncaughtException',(err)=>{
console.log("error",err)

})


import express from 'express'



import { dbconnection } from './database/dbconnection.js'
import userrouter from './src/modules/user/user.routes.js'
import messagerouter from './src/modules/message/message.routes.js'
import { apperror } from './src/utils/apperror.js'
import { globalcatcherror } from './src/middleware/globalcatcherror.js'
import dotenv from 'dotenv'
import { photmodel } from './database/models/photo.model.js';
import {   singlefileupload } from './src/fileuploads/fileupload.js'

dotenv.config()
const app = express()
const port = 3000





app.post('/photos',singlefileupload('image'),async(req,res)=>{

req.body.image = req.file.filename
await photmodel.insertMany(req.body)
    console.log(req.files)
res.json({message:'success'})

})

app.use('/',express.static('uploads'))

app.get('/photos',async(req,res)=>{
  let photo = await photmodel.find()
  res.json({message:'success',photo})



})






app.use(express.json())
app.use(userrouter)
app.use(messagerouter)
dbconnection()


app.use('*',(req,res,next)=>{

next(new apperror(`no endpoint : ${req.originalUrl}`,404))

})


app.use(globalcatcherror)


process.on('unhandledRejection',(err)=>{
console.log("error",err)
})







app.get('/', (req, res) => res.send('Hello World!'))
app.listen(port, () => console.log(`Example app listening on port ${port}!`))