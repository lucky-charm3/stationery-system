import SideBar from '../components/Sidebar.jsx';
import {useState} from 'react';
import Header from '../components/Header.jsx';
import Toast from '../components/Toast.jsx';
import {Outlet} from 'react-router-dom'

export default function Dashboard(){
const [toast,setToast]=useState({isOpen:false,status:null,message:''})

    return (
        <div className='flex gap-2 items-start'>
           <SideBar />

<div className='flex flex-col flex-grow text-left h-screen p-4'> 
        <Header/>
        <div className='mt-16 p-4'>
        <Outlet context={{setToast}}/>
        <Toast toast={toast}  setToast={setToast} />
        </div>
    </div>
        </div>
    )
}
