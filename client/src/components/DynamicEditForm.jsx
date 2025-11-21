import {useState,useEffect} from 'react';
import {useOutletContext,useNavigate,useParams} from 'react-router-dom';
import {FaTrash} from 'react-icons/fa';
import {useForm} from 'react-hook-form';
import {useGetAllProducts} from '../hooks/productQuery.js';
import {useUpdateSale,useGetSaleById} from '../hooks/saleQuery.js';
import Modal from '../components/Modal.jsx';
import Table from '../components/Table.jsx';

export function EditSale(){
const{id}=useParams();

const{saleData}=useGetSaleById(id);

const [cart,setCart]=useState([saleData?.sale.items]);
const[current,setCurrent]=useState({id:'',quantity:1,priceSold:0})

const {data}=useGetAllProducts();

const{setToast}=useOutletContext();

const navigate=useNavigate();

const updateSale=useUpdateSale();

const totalPrice=cart.reduce((acc,curr)=>(curr.priceSold*current.quantity)+acc,0)

function addToCart(){
for(let i of cart)
{
    if(i.id===current.id)
    {
        return;
    }
}
setCart(prev=>([...prev,current]))
}

function removeFromCart(item)
{
const newCart=cart.filter(i=>item.id!==i.id)
setCart(newCart)
}

function getPrice()
{
    const product=data?.products.find(p=>p._id===current.item)
    return product.price;
}

async function handleSubmit(e){
    try{
    e.preventDefault();
    await updateSale.mutateAsync({items:cart,totalPrice})
    setToast(prev=>({...prev,
                                           status:'success',
                                           message:'Sale updated succesfully'
                                        }))
}
catch(error)
{
console.error(error.message);
setToast(prev=>({...prev,
                                           status:'danger',
                                           message:error.message
                                        }))
}
}

return(
    <Modal title='Edit Sale' onClose={navigate(-1)}>    
        <form onSubmit={handleSubmit} className='form'>
            <label className='label'>
                <span>Product(s):</span>
                <select value={current.id}  className='input'
                onChange={(e)=>setCurrent(prev=>({...prev,item:e.target.value}))}>
             {data?.products.map(p=>(
                <option key={p._id} value={p._id}>{p.name}</option>
             ))}
                </select>
            </label>

            <label className='label'>
                <span>Quantity:</span>
                <input type='number'
                 value={current.quantity}
                 onChange={(e)=>setCurrent(prev=>({...prev,quantity:Number(e.target.value)}))}
                  />
            </label>

            <label className='label'>
                <span>Price Sold(optional):</span>
                <input type='number'
                 value={current.priceSold||getPrice}
                 onChange={(e)=>setCurrent(prev=>({...prev,priceSold:Number(e.target.value)}))}
                  />
            </label>

            <button className='button' type='button' onClick={addToCart}>
                Add To Cart
            </button>

            <h1>Items sold in this sale:</h1>
            <Table headers={['Name','Price','Quantity','SubTotal','Actions']}>
                {cart.map(item=>(
                    <tr>
                        <td>{item.name}</td>
                        <td>{item.priceSold}</td>
                        <td>{item.quantity}</td>
                        <td>{item.priceSold*item.quantity}</td>
                        <td>
                            <button type='button' onClick={()=>removeFromCart(item)}>
                                <FaTrash size={20}/>
                            </button>
                        </td>
                    </tr>
                ))}
            </Table>
            <h1 className='font-bold'>GRAND TOTAL:{totalPrice}</h1>
            <button type='submit' className='button'>Complete Sale</button>
        </form>
        </Modal>    
)
}

export function DynamicEditForm(editConfig,type){
const {register,handleSubmit,formState:{errors},getValues,reset}=useForm({mode:'onChange'});

const{setToast}=useOutletContext();

const{id}=useParams();

const {updateHook:updateMutationHook,
               getHook,successMessage,fields}=editConfig;

const{data}=getHook(id)

const processedFields=fields.map(f=>{
    if(f.name==='confirmPassword')
    {
        return {...f,rules:{...f.rules,
                    validate:(value)=>value!==getValues('password')||'Passwords do not match'
                }}
    }
    return {...f};
})

useEffect(()=>{
    if(data)
    {
       const prefill=data[type];
       reset(prefill);
    }
},[reset,data,type])

const onSubmit=async (data)=>{
    try{
    await updateMutationHook.mutateAsync(data);
    setToast(prev=>({...prev,
                            isOpen:true,
                            status:'success',
                            message:successMessage
                        }))
    }
    catch(error)
    {
    console.error(error.message)
     setToast(prev=>({...prev,
                            isOpen:true,
                            status:'danger',
                            message:error.message
                        }))
    }
}

    return(
    <form onSubmit={handleSubmit(onSubmit)} className='form'>
         {processedFields.map(f=>(
            <label key={f.name} className='label'>
        <span>{f.label}:</span>
    {f.tag==='input'? (
        <input type={f.type} {...register(f.name,f.rules)} className='input'/>
    )
        :
        (
            <select {...register(f.name,f.rules)} className='input'>
                <option value=''>--Select {f.name}--</option>
                {f.options.map((option,index)=>(
                    <option key={index} value={option}>{option}</option>
                ))}
            </select>
        )
    }
    {errors[f.name]&&(<p className='error'>{errors[f.name].message}</p>)}
         </label>
         
    ))}
    <button className='button' type='submit'>
        {editConfig.title}
    </button>
        </form>    
    )
}