import {useEffect} from 'react';

export default function Toast({toast,setToast})
{
useEffect(()=>{
let toastTimer;
if(toast.isOpen)
{
 toastTimer=setTimeout(()=>{
    setToast(prev=>({...prev,isOpen:false}))
},3000)
}
return ()=>clearTimeout(toastTimer)

},[toast.isOpen,setToast])

return( 
    <div className={`relative top-4 left-4 transform-opacity
                                         transition duration-500 rounded-xl text-white
                                          px-4 py-2 ${toast.status==='success'?'bg-mint':'bg-danger'}`}>
     {toast.message}
     <div className={`absolute h-0 w-0 border-l-4 border-r-4 border-l-transparent
            border-r-transparent ${toast.status==='success'?'border-t-mint':'border-t-danger'} 
            transform -translate-x-1/2 left-1/2 -bottom-2 border-t-${toast.status==='success'?'mint':'danger'}`}>
        </div>
    </div>
)
}