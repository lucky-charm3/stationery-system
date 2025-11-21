const AppError=require('../utils/appError');

const errorHandler=(err,req,res,next)=>{
    const message=err.message;
    const status=err.status;
    const statusCode=err.statusCode;

    console.log(message);

    if(err instanceof AppError)
    {
    return res.status(statusCode).json({message:message,status:status})
    }

    return res.status(500).json({message:'Something is fucking terribly wrong'}) 
}

module.exports=errorHandler;