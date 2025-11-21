import {useParams,useOutletContext,useNavigate} from 'react-router-dom'
import { FaExclamationTriangle } from "react-icons/fa";

export default function DynamicDelete({deleteConfig})
{
    const {text,hook:useDeleteHook,successMessage}=deleteConfig;

    const{id}=useParams();

    const navigate=useNavigate()

    const {setToast}=useOutletContext();

    const deleteMutation=useDeleteHook();

    async function deleteItem(e)
    {
    try{
    e.preventDefault()
    await deleteMutation.mutateAsync(id)
    setToast(prev=>({...prev,
                                isOpen:true,
                                status:'success',
                                message:successMessage
                                }))

    }
    catch(error)
    {
        console.error(error.message);
        setToast(prev=>({...prev,
                                    isOpen:true,
                                    status:'danger',
                                message:error.message
                                }))
    }
}

    return(
        <div className='form'>
       <p className='font-semibold text-lg flex space-x-3'>
        <FaExclamationTriangle size={20}/>
        {text}
        </p>
       <div className='flex justify-between items-center'>
        <button type='button' onClick={()=>navigate(-1)}>
            Cancel
        </button>
        <button type='button' onClick={deleteItem} className='button bg-danger'>
           Yes,Delete
        </button>
       </div>
        </div>
    )
}