import axios from 'axios';

export const axiosInstance=axios.create({
    baseURL:import.meta.env.VITE_APP_BASE_URL,
    timeout:10000,
    headers:{
        'Content-Type':'application/json'
    }
})

axiosInstance.interceptors.request.use(
(config)=>{
    const token=localStorage.getItem('token');
    if(token)
    {
    config.headers.Authorization=`Bearer ${token}`
    }
    console.log('Outgoing request ',config);
    return config;
},
(error)=>{
    console.log('An error occured in the outgoing request ',error.message);
    return Promise.reject(error);
}
)

axiosInstance.interceptors.response.use(
    (response)=>{
        console.log('Incoming response ',response);
        return response;
    },
    (error)=>{
        if(error.response&&error.response.status===401)
        {
        localStorage.removeItem('token');
        window.location.href='/login';
        }
        console.log('An error occured in the incoming response ',error.message);
        return Promise.reject(error);
    }
)

