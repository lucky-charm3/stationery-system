export default function Spinner({text})
{
    return(
        <div className='flex items-center justify-center text-semibold text-lg'>
        <div className='h-12 w-12 rounded-full animate-spin border-t-2 border-forest'>
        </div>
        <p>{text}</p>
        </div>
    )
}