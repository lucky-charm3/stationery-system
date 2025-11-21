export default function Pagination({setPage,currentPage,totalPages})
{
    return(
        <div className='flex flex-col space-y-2'>
            <div className='justify-between items-center'>
            <button onClick={setPage(currentPage-1)} disabled={currentPage===1}
            className='button bg-gray-300 border border-gray-600'>
                Previous
            </button>
            <button onClick={setPage(currentPage+1)} disabled={currentPage===totalPages}
            className='button bg-gray-300 border border-gray-600'>
                Next
            </button>
            </div>
            <p className='font-thin text-lg tracking-wide'>
                Page {currentPage} of {totalPages}
                </p>
        </div>
    )
}