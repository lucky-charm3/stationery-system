import {useState,useRef} from 'react';
import {Outlet,useNavigate,useSearchParams} from 'react-router-dom';
import {useGetAllSales} from '../hooks/saleQuery.js';
import useAuth from '../context/authContext.js';
import OptionsCard from '../components/OptionsCard.jsx';
import Pagination from '../components/Pagination.jsx';
import Table from '../components/Table.jsx';
import Spinner from '../components/Spinner.jsx';

function SaleRow({sale,isAdmin,isBossOrWorker})
{
const[isOpen,setIsOpen]=useState(false);

const triggerRef=useRef(null);

const navigate=useNavigate();

const actions=[];

if(isAdmin||isBossOrWorker)
{
    actions.push(
        {
        label:'View',
        type:'view',
        onClick:()=>navigate(`/dashboard/sales/${sale._id}/view`)
    },
     {
        label:'Edit',
        type:'edit',
        onClick:()=>navigate(`/dashboard/sales/${sale._id}/edit`)
    },

)
}

if(isAdmin)
{
    actions.push({
        label:'Delete',
        type:'delete',
        onClick:()=>navigate(`/dashboard/sales/${sale._id}/delete`)
    })
}

return(
    <tr>
     <td className='px-4 py-2'>{sale._id}</td>
     <td className='px-4 py-2'>{sale.items.join(', ')}</td>
     <td className='px-4 py-2'>{sale.totalPrice.fixed(2)}</td>
     <td className='px-4 py-2'>{sale.created_by}</td>
     <td className='px-4 py-2'>
        <OptionsCard isOpen={isOpen}  
        setIsOpen={setIsOpen} actions={actions} triggerRef={triggerRef}
        />
     </td>
    </tr>
)
}
export default function Sales()
{

    const [searchParams,setSearchParams]=useSearchParams();
    const page=Number(searchParams.get('page')||1)
    const search=searchParams.get('search')||'';

    const {user}=useAuth();

    const navigate=useNavigate();

    const{data,isLoading,refetch}=useGetAllSales({page,search})

    const handleSearchChange=(e)=>{
    setSearchParams({page:1,search:e.target.value})
    }

    const handlePageChange=(current)=>{
        setSearchParams({page:current,search})
    }

    return(
        <div className='flex flex-col space-y-5'>

            <div className='flex justify-between items-center'>
                <h1 className='text-2xl text-forest font-semibold'>Sales Control</h1>
                <button className='button bg-forest'
                onClick={()=>navigate('/dashboard/sales/add')}>
               Add Sale
                </button>
            </div>

            <div className='flex justify-between items-center'>
                <input className='input' onChange={handleSearchChange}
                type='search'
                value={searchParams.search}
                 placeholder='Search by items'/>
                 <button className='button bg-forest' onClick={refetch}>
                    Search
                    </button> 
            </div>

            <Table headers={['SaleId','Items','Total Price','CreatedBy','CreatedAt']}>
              {data?.sales.map(sale=>(
                data?.sales.length===0?(
                    <tr>
                        <td colspan='5'>No any sales available here...</td>
                    </tr>
                )
                :
                isLoading?
                (
                    <tr>
                        <td colspan='5'>
                            <Spinner text='Loading sales...'/>
                        </td>
                    </tr>
                ):
                <SaleRow key={sale._id} sale={sale} isAdmin={user?.role==='Admin'}
                 isBossOrWorker={user?.role==='Boss'||user?.role==='Worker'}/>
              ))}
            </Table>

            <Pagination currentPage={page}
            totalPages={data?.totalPages}
            setPage={handlePageChange}
            />

            <Outlet/>
        </div>
    )
}