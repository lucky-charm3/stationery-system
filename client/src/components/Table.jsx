export default function Table({headers,children})
{
    return(
        <div className='border-l-2 border-forest shadow-md bg-white rounded-lg'>
        <table className='overflow-x-auto divide-y-2 divide-mint'>
            <thead className='bg-forest text-left uppercase font-medium'>
                <tr>
               {headers.map((header,index)=>(
                <td key={index} className='px-6 py-2'>{header}</td>
               ))}
               </tr>
            </thead>
            <tbody>
                {children}
            </tbody>
        </table>
        </div>
    )
}