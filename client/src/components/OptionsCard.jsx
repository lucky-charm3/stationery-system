import { useEffect, useRef } from 'react';
import {FaEllipsisV,FaTrash,FaEdit,FaEye} from 'react-icons/fa';

const iconsMap={
    delete:<FaTrash/>,
    view:<FaEye/>,
    edit:<FaEdit/>
}

export default function OptionsCard({isOpen, setIsOpen, actions,triggerRef}) {
    const cardRef = useRef();

    useEffect(() => {
        function handleClickOutside(e) {
            if (cardRef.current &&
                 !cardRef.current.contains(e.target)&&
                 !triggerRef.current.contains(e.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [setIsOpen,cardRef,triggerRef]);

    if (!isOpen) return null;

    return (
        <div className='relative'>
            <button onClick={()=>setIsOpen(!isOpen)}>
            <FaEllipsisV/>
            </button>
            <div 
            className='absolute right-0 top-full mt-1 z-40 bg-white rounded-lg shadow-xl p-1 flex flex-col min-w-[120px] border border-stoneGray' 
            ref={cardRef}>
           {actions.map(action=>(
            <button onClick={action.onClick} className='flex items-center space-x-3'>
                {iconsMap[action.type]}
                {action.label}
            </button>
           ))}
        </div>
        </div>
        
    );
}