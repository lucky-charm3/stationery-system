const jwt=require('jsonwebtoken');
const User=require('../models/userModel');
const AppError=require('../utils/appError');

const authMiddleware={
authentication:async (req,res,next)=>{
try{
   const authHeader=req.headers.authorization||request.headers.Authorization;
   
   if(!authHeader||!authHeader.startsWith('Bearer '))
   {
    return res.status(401).json({message:'Wrong authorization header format'})
   }

   const token=authHeader.split(' ')[1];
   const decoded=jwt.verify(token,process.env.SECRET_KEY);
   const user=await User.findById(decoded.id);

   if(!user)
   {
    return res.status(404).json({message:'user not found'});
   }

   req.user=user;

   next();
    }
    catch(error)
    {
res.status(500).json({message:`Internal server error ${error.message}`});
    }
    },

    roleMiddleware:(...roles)=>{
        return (req,res,next)=>{
            if(!roles.includes(req.user.role))
            {
                throw new AppError(`Forbidden! only ${roles.join(' ,')} are allowed`,403)
            }
            next();
        }
    }
}

module.exports=authMiddleware;