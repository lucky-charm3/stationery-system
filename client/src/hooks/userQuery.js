import {useQuery,useMutation,useQueryClient} from '@tanstack/react-query';
import {axiosInstance} from '../apis/axios.js';

const USERS_QUERY_KEY='users'
const USER_QUERY_KEY='user'

export const useGetAllUsers=(params={},options={})=>{
return useQuery({
    queryFn:async ()=>{
        const response=await axiosInstance.get('/users',params);
        return response.data;
    },
    queryKey:[USERS_QUERY_KEY,params],
    ...options
})
}

export const useGetUserById=(id,options={})=>{
    return useQuery({
        queryFn:async ()=>{
            const response=await axiosInstance.get(`/users/${id}`);
            return response.data;
        },
        queryKey:[USER_QUERY_KEY,id],
        enabled:!!id,
        ...options
    })
}

export const useCreateUser=(options={})=>{
    const queryClient=useQueryClient();

    return useMutation({
        mutationFn:async (data)=>{
            const response=await axiosInstance.post('/users',data);
            return response.data;
        },
        onSuccess:()=>{
            console.log('User created succesfully');
            queryClient.invalidateQueries([USERS_QUERY_KEY])
        },
        ...options
    })
}

export const useUpdateUser=(options={})=>{
    const queryClient=useQueryClient();

    return useMutation({
        mutationFn:async ({id,data})=>{
        const response=await axiosInstance.patch(`/users/${id}`,data);
        return response.data;
        },
        onSuccess:(_res,variables)=>{
            const {id}=variables;
            console.log('User updated succesfully');
            queryClient.invalidateQueries([USER_QUERY_KEY,id]);
            queryClient.invalidateQueries([USERS_QUERY_KEY])
        },
        ...options
    })
}

export const useDeleteUser=(options={})=>{
    const queryClient=useQueryClient();

    return useMutation({
        mutationFn:async (id)=>{    
        const response=await axiosInstance.delete(`/users/${id}`);
        return response.data;
        },
        onSuccess:(_res,id)=>{
            console.log('User deleted succesfully');
            queryClient.invalidateQueries([USER_QUERY_KEY,id]);
            queryClient.invalidateQueries([USERS_QUERY_KEY])
        },
        ...options
    })
}