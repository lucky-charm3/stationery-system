class AppError extends Error{
    constructor(message,statusCode)
    {
        super(message);
        this.name=this.constructor.name;
        this.status=this.statusCode.startsWith('4')?'fail':'error';
        this.statusCode=statusCode||500;

        Error.captureStackTrace(this,this.constructor)
    }
}

module.exports=AppError;