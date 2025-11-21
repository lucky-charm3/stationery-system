import {useNavigate,useParams} from 'react-router-dom';
import {useGetSaleById} from '../hooks/saleQuery.js';
import Modal from '../components/Modal.jsx';
import Table from '../components/Table.jsx';
import Spinner from '../components/Spinner.jsx'

export function SaleView()
{
    const navigate=useNavigate();

    const {id}=useParams();

    const {data,isLoading}=useGetSaleById(id);

    if(isLoading) return <Spinner text='Loading sale data..'/>
   
    return(
        <Modal title='Sale Details' onClose={()=>navigate(-1)}>
        <div className='form'>
        <h1 className='font-semibold text-center'>Items in this sale:</h1>
        <Table headers={['Name','Price','Quantity','SubTotal']}>
                        {data?.items.map(item=>(
                            <tr>
                                <td className='px-4 py-1'>{item.name}</td>
                                <td className='px-4 py-1'>{item.priceSold}</td>
                                <td className='px-4 py-1'>{item.quantity}</td>
                                <td className='px-4 py-1'>{item.priceSold*item.quantity}</td>
                            </tr>
                        ))}
                    </Table>
                    <p><span className='font-semibold'>Total Price:</span>{data?.sale.totalPrice}</p>
                    <p><span className='font-semibold'>Created By:</span>{data?.sale.created_by.name}</p>
                    <p><span className='font-semibold'>Created At:</span>{data?.sale.createdAt}</p>
        </div>
        </Modal>
    )
}
export  function DynamicView({viewConfig})
{
    const {id}=useParams();

    const{key,hook:useGetHook,fields}=viewConfig;

    const{data,isLoading}=useGetHook(id);

    if(isLoading) return <Spinner text={`Loading ${key}...`}/>

    return(
        <div className='form'>
         {fields.map(f=>(
            <p><span className='font-semibold'>{f.label}:</span>{data?data[key]:''}</p>
         ))}
        </div>
    )
}