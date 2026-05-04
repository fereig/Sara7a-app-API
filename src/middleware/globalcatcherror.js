

export const globalcatcherror = (err,req,res,next)=>{
    err.statuscode=err.statuscode || 500
    if(process.env.MODE=='prod'){

res.status(err.statuscode).json({error:err.message})

    }else{
        res.status(err.statuscode).json({error:err.message,stack:err.stack})

    }
    
}