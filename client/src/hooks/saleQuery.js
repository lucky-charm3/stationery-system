import {useQuery,useMutation,useQueryClient} from '@tanstack/react-query';
import {axiosInstance} from '../apis/axios.js';

const SALES_QUERY_KEY='sales'
const SALE_QUERY_KEY='sale'

export const useGetAllSales=(params={},options={})=>{
return useQuery({
    queryFn:async ()=>{
        const response=await axiosInstance.get('/sales',params);
        return response.data;
    },
    queryKey:[SALES_QUERY_KEY,params],
    ...options
})
}

export const useGetSaleById=(id,options={})=>{
    return useQuery({
        queryFn:async ()=>{
            const response=await axiosInstance.get(`/sales/${id}`);
            return response.data;
        },
        queryKey:[SALE_QUERY_KEY,id],
        enabled:!!id,
        ...options
    })
}

export const useCreateSale=(options={})=>{
    const queryClient=useQueryClient();

    return useMutation({
        mutationFn:async (data)=>{
            const response=await axiosInstance.post('/sales',data);
            return response.data;
        },
        onSuccess:()=>{
            console.log('Sale created succesfully');
            queryClient.invalidateQueries([SALES_QUERY_KEY])
        },
        ...options
    })
}

export const useUpdateSale=(options={})=>{
    const queryClient=useQueryClient();

    return useMutation({
        mutationFn:async ({id,data})=>{
        const response=await axiosInstance.patch(`/sales/${id}`,data);
        return response.data;
        },
        onSuccess:(_res,variables)=>{
            const {id}=variables;
            console.log('Sale updated succesfully');
            queryClient.invalidateQueries([SALE_QUERY_KEY,id]);
            queryClient.invalidateQueries([SALES_QUERY_KEY])
        },
        ...options
    })
}

export const useDeleteSale=(options={})=>{
    const queryClient=useQueryClient();

    return useMutation({
        mutationFn:async (id)=>{    
        const response=await axiosInstance.delete(`/sales/${id}`);
        return response.data;
        },
        onSuccess:(_res,id)=>{
            console.log('Sale deleted succesfully');
            queryClient.invalidateQueries([SALE_QUERY_KEY,id]);
            queryClient.invalidateQueries([SALES_QUERY_KEY])
        },
        ...options
    })
}