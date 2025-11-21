import {useEffect,useRef} from 'react';

export default function Modal({title,onClose,children}) {

    const modalRef=useRef(null);
    
useEffect(()=>{
const handleClickOutside=(e)=>{
    if(modalRef.current&&!modalRef.current.contains(e.target))
    {
        onClose();
    }
}
document.addEventListener('mousedown',handleClickOutside);
return ()=>document.removeEventListener('mousedown',handleClickOutside)
},[onClose])
    
    return(
        <div className='fixed inset-0 z-40 bg-black bg-opacity-50 flex items-center justify-center'>
            <div onClick={(e) => e.stopPropagation()} ref={modalRef}
                 className='relative bg-white flex flex-col space-y-4 p-4 rounded-lg shadow-md w-full max-w-2xl mx-4'>
                <button onClick={onClose} 
                        className='font-bold hover:font-extrabold text-2xl absolute z-50 top-2 right-2'>X</button>
                <h1 className='font-semibold text-xl bg-leaf '>{title}</h1>
                {children}
            </div>
        </div>
    )
}