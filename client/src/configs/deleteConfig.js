import {useDeleteUser} from '../hooks/userQuery.js';
import {useDeleteProduct} from '../hooks/productQuery.js';
import {useDeleteSale} from  '../hooks/saleQuery.js';

export const deleteConfig={
user:{
    title:'Delete User',
    text:'Are you sure you want to delete this user?',
    hook:useDeleteUser,
    successMessage:'User deleted succesfully'
},
product:{
    title:'Delete Product',
    text:'Are you sure you want to delete this product?',
    hook:useDeleteProduct,
    successMessage:'Product deleted succesfully'
},
sale:{
    title:'Delete Sale',
    text:'Are you sure you want to delete this sale?',
    hook:useDeleteSale,
   successMessage:'Sale deleted succesfully'
}
}