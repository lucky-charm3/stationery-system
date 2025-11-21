import {useMutation,useQuery,useQueryClient} from '@tanstack/react-query';
import {axiosInstance} from '../apis/axios.js';

const PRODUCTS_QUERY_KEY='products';
const PRODUCT_QUERY_KEY='product'

export const useGetAllProducts=(params={},options={})=>{
    return useQuery({
    queryFn:async ()=>{
    const response=await axiosInstance.get('/products',{params})
    return response.data;
    },
    queryKey:[PRODUCTS_QUERY_KEY,params],
    ...options
})
}

export const useGetProductById=(id,options={})=>{
    return useQuery({
    queryFn:async ()=>{
        const response=await axiosInstance.get(`/products/${id}`);
        return response.data;
    },
    queryKey:[PRODUCT_QUERY_KEY,id],
    enabled:!!id,
    ...options
    })
}

export const useCreateProduct=(options={})=>{
    const queryClient=useQueryClient();

    return useMutation({
        mutationFn:async (data)=>{
            const response=await axiosInstance.post('/products',data);
            return response.data;
        },
        onSuccess:()=>{
            console.log('Product created succesfully')
            queryClient.invalidateQueries([PRODUCTS_QUERY_KEY])
        },
        ...options
    })
}

export const useUpdateProduct=(options={})=>{
    const queryClient=useQueryClient();

    return useMutation({
        mutationFn:async ({id,data})=>{
            const response=await axiosInstance.patch(`/products/${id}`,data)
            return response.data;
        },
        onSuccess: (_res,variables)=>{
        const {id}=variables;
        console.log('Product updated succesfully');
        queryClient.invalidateQueries([PRODUCT_QUERY_KEY,id]);
        queryClient.invalidateQueries([PRODUCTS_QUERY_KEY])
        },
        ...options
    })
}

    export const useDeleteProduct=(options={})=>{
        const queryClient=useQueryClient();

        return useMutation({
            mutationFn:async (id)=>{
                const response=await axiosInstance.delete(`/products/${id}`);
                return response.data;
            },
            onSuccess:(_res,id)=>{
                console.log('Product deleted succesfully');
                queryClient.invalidateQueries([PRODUCT_QUERY_KEY,id])
                queryClient.invalidateQueries([PRODUCTS_QUERY_KEY])
            },
            ...options
        })
    }
