import useAuth from '../context/authContext.js';

export default function Header() {
    const {user} = useAuth();

    const userName = user?.name || "Guest";
    const userRole = user?.role || "User";
    const firstLetter = userName.charAt(0).toUpperCase();

    return (
        <header className='bg-forest shadow-xl flex justify-between py-3 px-6 absolute w-full top-0 left-0 md:left-64 right-0'>
            
            <h1 className='text-xl font-bold text-stoneGray'>
                Welcome to Agy Stationery!
            </h1>
            
            <div className='flex items-center gap-3'>
                
                <div className='flex flex-col gap-0 items-end text-stoneGray'>
                    <h1 className='text-lg font-semibold'>{userName}</h1>
                    <h1 className='text-sm font-light'>{userRole}</h1> 
                </div>

                <div className='bg-mint rounded-full h-10 w-10 flex items-center justify-center text-forest shadow-md'>
                    <p className='font-extrabold text-xl'>{firstLetter}</p>
                </div>
                
            </div>
        </header>
    );
}