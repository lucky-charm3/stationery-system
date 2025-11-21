import { useNavigate } from 'react-router-dom';
import { FaClipboardList, FaArrowRight } from 'react-icons/fa6';

export default function Welcome() {
    const navigate = useNavigate();

    return (
        
        <div className='min-h-screenflex items-center justify-center p-4 md:p-8'>
            
            <div className='w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden md:flex'>
                
            
                <div className='w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center items-center text-center bg-forest text-stoneGray'>
                    <FaClipboardList className='text-mint text-6xl mb-4 animate-pulse' />
                    <h1 className='text-4xl md:text-5xl font-extrabold leading-tight'>
                        Agy Stationery
                    </h1>
                    <p className='mt-3 text-lg font-light'>
                        Your Inventory, Sales, and Profit Control Center.
                    </p>
                    <p className='mt-6 text-sm text-mint'>
                        *MERN Stack Powered Efficiency*
                    </p>
                </div>

                <div className='w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center text-center md:text-left'>
                    <h2 className='text-3xl font-bold text-charcoal mb-4'>
                        Welcome Back!
                    </h2>
                    <p className='text-charcoal/80 mb-8 text-lg'>
                        Please log in to manage your stock, record sales, and view your business analytics.
                    </p>
                    
                    <button 
                        onClick={() => navigate('/login')}
                        className='
                            bg-mint 
                            text-forest 
                            font-bold 
                            py-4 
                            px-8 
                            rounded-xl 
                            shadow-lg 
                            hover:bg-leaf 
                            hover:shadow-xl 
                            transition-all 
                            duration-300
                            text-xl
                            flex items-center justify-center gap-2
                            w-full md:w-auto
                            transform hover:scale-105
                        '
                    >
                        Login Now
                        <FaArrowRight className='ml-2' />
                    </button>
                    
                    <p className='mt-6 text-sm text-charcoal/60'>
                        Need help? Contact your system administrator. +255 715 455 422
                    </p>
                </div>
            </div>
        </div>
    );
}