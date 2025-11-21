const express=require('express');
const app=express();

const mongoose=require('mongoose');

const cors=require('cors');
const errorHandler=require('./middleware/errorHandler');
const logger=require('./middleware/loggingMiddleware');
const limiter=require('./middleware/rateLimiter');

const dotenv=require('dotenv');
dotenv.config();

const userRouter=require('./routes/usersRoute');
const productRouter=require('./routes/productsRoute');
const salesRouter=require('./routes/salesRoute');

app.use(logger);
app.use(limiter)

app.use(
  cors({origin:process.env.CLIENT_URL,credentials:true})
);

 app.use(express.json());
 app.use(express.urlencoded({extended:true}));

 app.use('/users',userRouter);
 app.use('/products',productRouter);
 app.use('/sales',salesRouter);

 app.use(errorHandler)

 const PORT=process.env.PORT;

 const startServer=async ()=>{
    try{
 await mongoose.connect(process.env.MONGO_URI);
 console.log('connected to mongoose succesfully');
 app.listen(PORT,()=>console.log(`Server running at http://localhost:${PORT}`))
    }
    catch(error)
    {
   console.error(error.message)
    }
 }

 startServer();

