import nodemailer from 'nodemailer'
import { emailtemplate } from './emailtemplate.js';
import jwt from "jsonwebtoken"

export const sendemail = async(email)=>{


    const transporter = nodemailer.createTransport({
        service:'gmail',
        auth: {
          user: "okhaled6618@gmail.com",
          pass: "kamq lmjl rmnw lipa",
        },
      });
      let token = jwt.sign({email},process.env.JWT_KEY)
      const info = await transporter.sendMail({
        from: '"route course" <okhaled6618@gmail.com>', // sender address
        to: email, // list of receivers
        subject: "Hello ✔", // Subject line
        text: "Hello world?", // plain text body
        html: emailtemplate(token), // html body
      });
    
      console.log("Message sent: %s", info.messageId);





}