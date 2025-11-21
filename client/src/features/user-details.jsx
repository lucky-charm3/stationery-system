import { FaUserCircle } from 'react-icons/fa';
import {FaXmark} from 'react-icons/fa6'

export default function UserDetailsModal({ user, onClose }) {
    if (!user) return null;

    return (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-charcoal/50 backdrop-blur-sm p-4' onClick={onClose}>
            
            <div 
                className='bg-white rounded-xl shadow-2xl p-8 w-full max-w-md transform transition-all duration-300 scale-100'
                onClick={(e) => e.stopPropagation()} 
            >
                <header className='flex justify-between items-center border-b border-stoneGray pb-3 mb-4'>
                    <h2 className='text-2xl font-bold text-forest flex items-center gap-2'>
                        <FaUserCircle className='text-mint' /> User Details
                    </h2>
                    <button onClick={onClose} className='text-charcoal hover:text-danger'>
                        <FaXmark size={24} />
                    </button>
                </header>

                <div className='space-y-4'>
                    <div className='flex justify-between items-center py-2 border-b border-stoneGray/50'>
                        <span className='font-medium text-charcoal'>Full Name:</span>
                        <span className='font-semibold text-forest'>{user.name}</span>
                    </div>

                    <div className='flex justify-between items-center py-2 border-b border-stoneGray/50'>
                        <span className='font-medium text-charcoal'>Phone Number:</span>
                        <span className='font-semibold text-forest'>{user.phoneNumber}</span>
                    </div>

                    <div className='flex justify-between items-center py-2 border-b border-stoneGray/50'>
                        <span className='font-medium text-charcoal'>Role:</span>
                        <span className={`font-extrabold uppercase ${user.role === 'admin' ? 'text-danger' : 'text-forest'}`}>
                            {user.role}
                        </span>
                    </div>

                    <div className='flex justify-between items-center py-2 text-sm text-charcoal/70'>
                        <span className='font-light'>Member Since:</span>
                        <span>{new Date(user.createdAt).toLocaleDateString()}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}