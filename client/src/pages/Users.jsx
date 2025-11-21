import {useState,useRef} from 'react';
import {Outlet,useNavigate,useSearchParams} from 'react-router-dom';
import {useGetAllUsers} from '../hooks/userQuery.js';
import useAuth from '../context/authContext.js';
import OptionsCard from '../components/OptionsCard.jsx';
import Pagination from '../components/Pagination.jsx';
import Table from '../components/Table.jsx';
import Spinner from '../components/Spinner.jsx';

function UserRow({user,isAdmin,isBoss,isWorker})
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
        onClick:()=>navigate(`/dashboard/users/${user._id}/view`)
    }
)
}

if(isAdmin||isBoss)
{
    actions.push(
     {
        label:'Edit',
        type:'edit',
        onClick:()=>navigate(`/dashboard/users/${user._id}/edit`)
    })
}

if(isAdmin)
{
    actions.push({
        label:'Delete',
        type:'delete',
        onClick:()=>navigate(`/dashboard/users/${user._id}/delete`)
    })
}

return(
    <tr>
     <td className='px-4 py-2'>{user._id}</td>
     <td className='px-4 py-2'>{user.name}</td>
     <td className='px-4 py-2'>{user.phoneNumber}</td>
     <td className='px-4 py-2'>{user.role}</td>
     <td className='px-4 py-2'>
        <OptionsCard isOpen={isOpen}  
        setIsOpen={setIsOpen} actions={actions} triggerRef={triggerRef}
        />
     </td>
    </tr>
)
}

export default function Users()
{

    const [searchParams,setSearchParams]=useSearchParams();
    const page=Number(searchParams.get('page')||1)
    const search=searchParams.get('search')||'';

    const {user}=useAuth();
    
    const navigate=useNavigate();
    
    const{data,isLoading,refetch}=useGetAllUsers({page,search})

    const handleSearchChange=(e)=>{
    setSearchParams({page:1,search:e.target.value})
    }

    const handlePageChange=(current)=>{
        setSearchParams({page:current,search})
    }

    return(
        <div className='flex flex-col space-y-5'>
            <div className='flex justify-between items-center'>
                <h1 className='text-2xl text-forest font-semibold'>Users Control</h1>
                <button className={`button bg-forest ${user?.role!=='Admin'||user?.role!=='Boss'?'hidden':''}`}
                onClick={()=>navigate('/dashboard/users/add')}>
               Add User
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

            <Table headers={['UserId','Name','Phone Number','Role']}>
              {data?.users.map(product=>(
                data?.users.length===0?(
                    <tr>
                        <td colspan='5'>No any users available here...</td>
                    </tr>
                )
                :
                isLoading?
                (
                    <tr>
                        <td colspan='5'>
                            <Spinner text='Loading users...'/>
                        </td>
                    </tr>
                ):
                <UserRow key={product._id} product={product} isAdmin={user?.role==='Admin'}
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