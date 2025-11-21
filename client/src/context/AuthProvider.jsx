import {useState,useEffect} from 'react';
import {useMutation} from '@tanstack/react-query';
import {axiosInstance} from '../apis/axios.js'
import {AuthContext} from './authContext.js';

export default function AuthProvider({children})
{
const[user,setUser]=useState(null);
const[loading,setIsLoading]=useState(true);

useEffect(()=>{
    async function loadUser(){
    const token=localStorage.getItem('token');
    if(!token)
    {
        setIsLoading(false);
        return;
    }
    try{
    const response=await axiosInstance.get('/users/me');
    setUser(response.data.user)
    }
    catch(error)
    {
    console.error(error.message)
    localStorage.removeItem("token");
    setUser(null);
    }
    setIsLoading(false);
}
loadUser();
},[])

const loginMutation=useMutation({
mutationFn:async (data)=>{
    const response=await axiosInstance.post('/users/login',data);
    return response.data;
},
onSuccess:(res,variables)=>{
    setUser(res?.user)
    localStorage.setItem('token',res?.token)
    console.log(`User ${variables.name} logged in succesfully`);
}
})

const login=async (data)=>{
    try{
    loginMutation.mutateAsync(data);
    }
    catch(error)
    {
        console.error(error.message)
    }
}

const logout=()=>{
    localStorage.removeItem('token');
    setUser(null)
}
    return(
<AuthContext.Provider value={{user,
    login,logout,
    loading,isAuthenticated:!!user}}>
{children}
</AuthContext.Provider>
    )
}