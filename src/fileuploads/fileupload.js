
import multer from "multer"
import { apperror } from "../utils/apperror.js";
import { v4 as uuidv4 } from 'uuid';



const fileupload = ()=>{

    const storage = multer.diskStorage({
        destination: function (req, file, cb) {
          cb(null, 'uploads/')
        },
        filename: function (req, file, cb) {
          cb(null, uuidv4() +'-' + file.originalname)
        }
      })
    
      function fileFilter (req, file, cb) {
    
    console.log(file)
        if(file.mimetype.startsWith('image')){
          cb(null, true)
        }
       else{
    
         cb(new apperror("image only",401), false)
      }
        
      
    
      }
    
        const upload = multer( {storage ,fileFilter})
return upload

}


export const singlefileupload =(fieldname)=> fileupload().single(fieldname)

export const arrayoffilesupload =(fieldname)=> fileupload().array(fieldname)
