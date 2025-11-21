import {useGetUserById} from '../hooks/userQuery.js';
import {useGetProductById} from '../hooks/productQuery.js'

export const viewConfig={
    user:{
       title:'User Details',
       key:'user',
       hook:useGetUserById,
       fields:[
       {label:'Name',key:'name'},
       {label:'Phone Number',key:'phoneNumber'},
       {label:'Role',key:'role'}
       ]
    },
    product:{
        title:'Product Details',
        key:'product',
        hook:useGetProductById,
        fields:[
            {label:'Name',key:'name'},
            {label:'Category',key:'category'},
            {label:'Stock',key:'stock'},
            {label:'Price',key:'price'},
            {label:'Barcode',key:'barcode'},
            {label:'CreatedBy',key:'created_by'}
        ]
    }
}