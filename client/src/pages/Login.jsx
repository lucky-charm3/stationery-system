import {useState} from 'react';
import {useForm} from 'react-hook-form';
import useAuth from '../context/authContext.js'
import {useNavigate} from 'react-router-dom';

export default function Login()
{
    const[error,setError]=useState('')
    const{register,handleSubmit,formState:{errors}}=useForm({mode:'onChange'})

    const {login}=useAuth();

    const navigate=useNavigate();

    const submit=async (data)=>{
        try{
            await login(data);
            navigate('/dashboard')
        }
        catch(error){
        setError(error.message)
        }
    }

    return(
        <form className='flex flex-col space-y-6 p-4 border rounded-lg
         border-gray-700 w-full '
        onSubmit={handleSubmit(submit)}>
            <div className='bg-forest p-2'>
            <h1 className='font-bold text-xl text-white'>Aggy Stationery</h1>
            </div>
       <label className='flex flex-col space-y-2'>
        <span>Your name:</span>
        <input {...register('name',
        {
            required:'The name cannot be empty'
        })} 
        className='rounded border px-4 py-2 focus:outline-none transition duration-500
        focus:ring-2 focus:ring-forest bg-transparent'
        placeholder='Enter your name'/>
        <p className='text-red-600 font-thin text-sm'>{errors?.name?.message}</p>
       </label>
       <label className='flex flex-col space-y-2'>
        <span>Password:</span>
     <input {...register('password',{
        required:'The password cannot be empty'
     })}
     type='password'
     className='rounded border px-4 py-2 focus:outline-none transition duration-500
        focus:ring-2 focus:ring-forest bg-transparent'
        placeholder='Enter your password'
     />
       <p className='text-red-600 font-thin text-sm'>{errors?.password?.message}</p>
       </label>

       {error&&<p className='px-6 py-4 bg-danger bg-opacity-50'>{error}</p>}
       <button type="submit" className='bg-forest text-white px-4 py-2 rounded font-bold hover:bg-green-400 '>
        Login
        </button>
        </form>
    )
}