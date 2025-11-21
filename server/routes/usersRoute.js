const express=require('express');
const userRouter=express.Router();
const auth=require('../middleware/authMiddleware');

const {createUser,loginUser,getMe,
    getUser,getUsers,updateUser,deleteUser}=require('../controllers/usersController');

userRouter.get('/',auth.authentication,auth.roleMiddleware('Admin','Boss'),getUsers);

userRouter.get('/:id',auth.authentication,auth.roleMiddleware('Boss','Admin'),getUser);

userRouter.get('/me',auth.authentication,getMe)

userRouter.post('/',auth.authentication,auth.roleMiddleware('Admin'),createUser);

userRouter.post('/login',loginUser)

userRouter.patch('/:id',auth.authentication,auth.roleMiddleware('Admin'),updateUser);

userRouter.delete('/:id',auth.authentication,auth.roleMiddleware('Admin'),deleteUser);

module.exports=userRouter;