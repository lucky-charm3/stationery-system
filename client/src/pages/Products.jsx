import {useState,useRef} from 'react';
import {Outlet,useNavigate,useSearchParams} from 'react-router-dom';
import {useGetAllProducts} from '../hooks/productQuery.js';
import useAuth from '../context/authContext.js';
import OptionsCard from '../components/OptionsCard.jsx';
import Pagination from '../components/Pagination.jsx';
import Table from '../components/Table.jsx';
import Spinner from '../components/Spinner.jsx';

function ProductRow({product,isAdmin,isBoss,isWorker})
{
const[isOpen,setIsOpen]=useState(false);

const triggerRef=useRef(null);

const navigate=useNavigate();

const actions=[];

if(isAdmin||isBoss||isWorker)
{
    actions.push(
        {
        label:'View',
        type:'view',
        onClick:()=>navigate(`/dashboard/products/${product._id}/view`)
    }
)
}

if(isAdmin||isBoss)
{
    actions.push(
     {
        label:'Edit',
        type:'edit',
        onClick:()=>navigate(`/dashboard/products/${product._id}/edit`)
    })
}

if(isAdmin)
{
    actions.push({
        label:'Delete',
        type:'delete',
        onClick:()=>navigate(`/dashboard/products/${product._id}/delete`)
    })
}

return(
    <tr>
     <td className='px-4 py-2'>{product._id}</td>
     <td className='px-4 py-2'>{product.name}</td>
     <td className='px-4 py-2'>{product.category}</td>
     <td className='px-4 py-2'>{product.stock}</td>
    <td className='px-4 py-2'>{product.price}</td>
         <td className='px-4 py-2'>{product.created_by.name}</td>
     <td className='px-4 py-2'>
        <OptionsCard isOpen={isOpen}  
        setIsOpen={setIsOpen} actions={actions} triggerRef={triggerRef}
        />
     </td>
    </tr>
)
}
export default function Products()
{

    const [searchParams,setSearchParams]=useSearchParams();
    const page=Number(searchParams.get('page')||1)
    const search=searchParams.get('search')||'';
    const category=searchParams.get('category');

    const {user}=useAuth();
    
    const navigate=useNavigate();
    
    const{data,isLoading,refetch}=useGetAllProducts({page,search})

    const handleSearchChange=(e)=>{
    setSearchParams({page:1,search:e.target.value,category:category})
    }

    const handleCategoryChange=(e)=>{
        setSearchParams({page:1,search:search,category:e.target.value})
    }

    const handlePageChange=(current)=>{
        setSearchParams({page:current,search})
    }

    return(
        <div className='flex flex-col space-y-5'>
            <div className='flex justify-between items-center'>
                <h1 className='text-2xl text-forest font-semibold'>Products Control</h1>
                <button className={`button bg-forest ${user?.role!=='Admin'||user?.role!=='Boss'?'hidden':''}`}
                onClick={()=>navigate('/dashboard/products/add')}>
               Add Product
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

            <div className='hidden md:flex items-center space-x-4'>
                <span className='font-semibold'>Filter By Category:</span>
                <select value={searchParams.category} onChange={handleCategoryChange}
                 className='input' >
                    <option value=''>--Select Category--</option>
                    <option value='good'>Good</option>
                    <option value='service'>Service</option>
                </select>
            </div>

            <Table headers={['ProductId','Name',' Category','Stock','Price','CreatedBy']}>
              {data?.products.map(product=>(
                data?.products.length===0?(
                    <tr>
                        <td colspan='5'>No any products available here...</td>
                    </tr>
                )
                :
                isLoading?
                (
                    <tr>
                        <td colspan='5'>
                            <Spinner text='Loading products...'/>
                        </td>
                    </tr>
                ):
                <ProductRow key={product._id} product={product} isAdmin={user?.role==='Admin'}
                 isBoss={user?.role==='Boss'} IsWorker={user?.role==='Worker'}/>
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