import {useNavigate} from 'react-router-dom';
import  useAuth from '../context/AuthProvider.jsx';
import Modal from '../components/Modal.jsx';

export default function Logout()
{
    const {user,logout}=useAuth();

    const navigate=useNavigate();

    return(
        <Modal title='Logout' onClose={()=>navigate(-1)}>
            <p className='text-semibold'>{user.name}, we shall miss 
                you so much yani🥹😭, are you really 
                sure that you want to do this?? </p>
                <div className='flex items-center justify-between'>
                    <button onClick={()=>navigate(-1)} className='button'>
                        Cancel
                    </button>
                    <button onClick={logout} className='button bg-danger text-white'>
                        Yes,logout ASAP
                    </button>
                </div>
        </Modal>
    )
}