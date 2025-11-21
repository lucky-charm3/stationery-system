const User=require('../models/userModel');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const {validationResult}=require('express-validator');

const createUser=async (req,res)=>{
    try{
        const errors=validationResult(req);

        if(!errors.isEmpty())
        {
            res.status(400).json({message:errors.array()})
        }

        const {name,phoneNumber,password,role}=req.body;

        const userExists = await User.findOne({ phoneNumber });
         
        if (userExists) {
        return res.status(409).json({ message: 'A user with this phone number already exists.' }); 
        }

        const hashed_password=await bcrypt.hash(password,10)

        const user=await User.create({
            name,
            phoneNumber,
            password:hashed_password,
            role
        })
    
        res.status(201).json({message:'User succesfully created',user})
    }
    catch(error)
    {
        console.log('Create user error ',error.message);
        res.status(500).json({message:'Internal server error'})
    }
}

const loginUser=async (req,res)=>{
    try{
    const{name,password}=req.body;
    const user=await User.findOne({name});

    if(!user)
    {
       return res.status(401).json({message:'Invalid credentials'});
    }

    const exists=await bcrypt.compare(password,user.password)
    
    if(!exists)
    {
     return res.status(401).json({message:'Invalid credentials'});
    }

    const token=await jwt.sign({_id:user._id,
                                                                    phoneNumber:user.phoneNumber,
                                                                    role:user.role},
                                                                    process.env.SECRET_KEY);


    res.status(200).json({message:'Logged in succesfully',user,token:token})
    }
    catch(error)
    {
  console.log('Login error ',error.message);
  res.status(500).json({message:'Internal server error'});
    }
}

const getUsers=async (req,res)=>{
    try{
 const users=await User.find();
 if(users.length===0)
 {
    return res.status(400).json({message:'users dont yet exist'})
 }
 res.status(200).json({message:'Users fetched succesfully',users:users})
    }
    catch(error)
    {
        console.error('Get users error ',error.message)
    res.status(500).json({message:`Internal server error`})
    }
}

const getUser=async (req,res)=>{
    try{
   const {id}=req.params;
   const user=await User.findById(id).select('-password');

   if(!user)
   {
    res.status(404).json({message:'User not found'})
   }
   res.status(200).json({message:'User fetched succesfully',user:user})
    }
    catch(error)
    {
        console.error('Get user error ',error.message)
   res.status(500).json({message:`Internal server error`})
    }
}

const getMe=async (req,res)=>{
    try{
     const id=req.user._id;
     const user=await User.findById(id);
     if(!user)
     {
        return res.status(404).json({message:'USER NOT FOUND'})
     }
     return res.status(200).json({message:'User(ME) fetched',user})
    }
    catch(error)
    {
  console.error('Update user error ', error.message);
  res.status(500).json({ message: `Internal server error` });
    }
}

const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, phoneNumber, password, role } = req.body;

        let updateData = { name, phoneNumber, role };

        if (password) {
            const salt = await bcrypt.genSalt(10);
            const hashed_password = await bcrypt.hash(password, salt);
            updateData.password = hashed_password;
        }

        const user = await User.findByIdAndUpdate(
            id,
            updateData,
            { new: true }
        ).select('-password');

        if (!user) {
            return res.status(400).json({ message: 'Failed to update the user' });
        }

        res.status(200).json({ message: 'User updated successfully', user });
    } catch (error) {
        console.error('Update user error ', error.message);
        res.status(500).json({ message: `Internal server error` });
    }
}

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findByIdAndDelete(id);

        if (!user) {
            return res.status(400).json({ message: 'Failed to delete user' });
        }
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        console.error('Delete user error ', error.message);
        res.status(500).json({ message: `Internal server error` });
    }
}

module.exports={createUser,loginUser,getMe,
    getUser,getUsers,updateUser,deleteUser}