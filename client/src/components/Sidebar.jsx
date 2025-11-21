import {useState} from 'react';
import {NavLink} from 'react-router-dom';
import {FaBars} from 'react-icons/fa';
import { FaHouse, FaChartLine, FaBox, FaUserGear, 
  FaRightFromBracket} from "react-icons/fa6";

export default function SideBar()
{
    const [isSidebarOpen,setIsSidebarOpen]=useState(false);
    
    return(
      <>
      <button onClick={()=>setIsSidebarOpen(!isSidebarOpen)} className='p-2 text-black block font-bold md:hidden  fixed z-50 top-2 left-4'>
          <FaBars size={22}/>
        </button>
        <div className={`h-screen absolute z-30 px-3 bg-forest top-0 bottom-0 md:translate-x-0 transition duration-500
        left-0 w-64 transform ${isSidebarOpen?'translate-x-0':'-translate-x-64'}`}>
        
        <div className='flex items-center gap-2 mt-4 mb-4'>
            <img src='./logo-stationery.jpg' alt='stationery-logo' className='h-12 w-12 rounded-full'/>
          <h1 className='font-semibold text-2xl'>Aggy Stationery</h1>
        </div>
        <nav className='flex flex-col gap-3'>
        <NavLink to='/dashboard' 
        className={({isActive})=>`${isActive?'bg-mint':''}  hover:bg-mint flex items-center gap-2 text-lg hover:font-semibold rounded px-2 py-3`} end>
        <FaHouse/>
        Home
        </NavLink>

        <NavLink to='/dashboard/sales'
        className={({isActive})=>`${isActive?'bg-mint':''}  hover:bg-mint flex items-center gap-2 text-lg hover:font-semibold rounded px-2 py-3`}>
          <FaChartLine/>
          Sales Control
          </NavLink>

        <NavLink to='/dashboard/products'
        className={({isActive})=>`${isActive?'bg-mint':''}  hover:bg-mint flex items-center gap-2 text-lg hover:font-semibold rounded px-2 py-3`}>
          <FaBox/>
          Products Control
          </NavLink>

        <NavLink to='/dashboard/users'
        className={({isActive})=>`${isActive?'bg-mint':''}  hover:bg-mint flex items-center gap-2 text-lg hover:font-semibold rounded px-2 py-3`}>
          <FaUserGear/>
          User Control
          </NavLink>

        <NavLink to='/dashboard/logout'
        className={({isActive})=>`${isActive?'bg-mint':''}  hover:bg-mint flex items-center gap-2 text-lg hover:font-semibold rounded px-2 py-3`}>
          <FaRightFromBracket/>
          User Control
          </NavLink>
          </nav>
          </div>
         </>
    )
}