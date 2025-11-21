import {useUpdateUser,useGetUserById} from '../hooks/userQuery.js';
import {useUpdateProduct,useGetProductById} from '../hooks/productQuery.js';

export const editConfig={
    user:{
    title:'Edit User',
    fields:[
        {
            name:'name',
            tag:'input',
            label:'Name',
            type:'text',
            rules:{required:true,minLength:3}
        },
        {
            name:'phoneNumber',
            tag:'input',
            label:'Phone Number',
            type:'text',
            rules:{required:true,
            pattern:{
            value:/^\+?\d{1,3}?[-.\s]?\(?\d{1,4}?\)?[-.\s]?\d{3,4}[-.\s]?\d{3,4}$/,
            message:'Please input a correct phone number'
            }
            }
        },
        {
            name:'password',
            tag:'input',
            label:'Password',
            type:'password',
            rules:{required:true,
            minLength:6
            }
        },
        {
            name:'role',
            tag:'select',
             options:['Admin','Boss','Cashier'],
            label:'Role',
            rules:{required:true,
            }
        },
    ],
    updateHook:useUpdateUser,
    getHook:useGetUserById,
    successMessage:'User updated succesfully'
    },
    product:{
    title:'Edit User',
    fields:[
        {
            name:'name',
            tag:'input',
            label:'Name',
            type:'text',
            rules:{required:true}
        },
        {
            name:'category',
            tag:'select',
            options:['bidhaa','huduma'],
            label:'Category',
            rules:{required:true,
            }
        },
        {
            name:'stock',
            label:'Stock',
            type:'number',
            rules:{required:true,
            min:1
            }
        },
        {
            name:'price',
            type:'number',
            label:'Price',
            rules:{required:true,
            }
        },
    ],
    updateHook:useUpdateProduct,
    getHook:useGetProductById,
    successMessage:'Product updated succesfully'
    }
}
