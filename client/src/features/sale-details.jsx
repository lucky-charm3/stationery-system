import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import {axiosInstance} from '../apis/axios.jsx'; 
import { FaReceipt, FaTag, FaClipboardList } from 'react-icons/fa6';

const fetchSale = async (id) => {
    const { data } = await axiosInstance.get(`/sales/${id}`);
    return data.sale;
};

export default function Sale() {
    const { id } = useParams(); 


    const { data: sale, isLoading, isError, error } = useQuery({
        queryKey: ['sale', id],
        queryFn: () => fetchSale(id),
        enabled: !!id, 
    });

    if (isLoading) {
        return (
            <div className='flex items-center justify-center h-full text-lg font-semibold text-charcoal'>
                Loading Sale Details... 📝
            </div>
        );
    }

    if (isError) {
        return (
            <div className='p-6 bg-danger/10 text-danger border border-danger rounded-lg'>
                Failed to load sale details: {error.message}. Check the sale ID. 💔
            </div>
        );
    }
    
    if (!sale) {
        return (
            <div className='p-6 text-center text-xl text-charcoal'>
                Sale not found. 🤷‍♀️
            </div>
        );
    }

    return (
        <div className='p-6'>
            <header className='mb-8 border-b border-leaf pb-3'>
                <h1 className='text-3xl font-bold text-forest flex items-center gap-2'>
                    <FaReceipt className='text-mint' /> Sale Transaction: <span className='text-charcoal text-2xl'>{sale._id.substring(0, 10)}...</span>
                </h1>
                <p className='text-sm text-charcoal mt-1'>
                    Sold on: {new Date(sale.createdAt).toLocaleDateString()} at {new Date(sale.createdAt).toLocaleTimeString()}
                </p>
                <p className='text-sm text-charcoal'>
                    Recorded by User ID: <span className='font-mono text-xs text-leaf'>{sale.created_by.id}</span>
                </p>
            </header>

            <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8'>
                <div className='bg-mint p-4 rounded-lg shadow-md text-forest flex flex-col items-start'>
                    <FaMoneyBillTrendUp size={24} />
                    <span className='text-sm mt-2'>Total Revenue</span>
                    <span className='text-2xl font-extrabold'>${sale.totalPrice.toFixed(2)}</span>
                </div>

                <div className='bg-leaf p-4 rounded-lg shadow-md text-stoneGray flex flex-col items-start'>
                    <FaTag size={24} />
                    <span className='text-sm mt-2'>Total Profit</span>
                    <span className='text-2xl font-extrabold'>${sale.profit.toFixed(2)}</span>
                </div>

                <div className='bg-stoneGray p-4 rounded-lg shadow-md text-charcoal flex flex-col items-start'>
                    <FaClipboardList size={24} />
                    <span className='text-sm mt-2'>Total Items Sold</span>
                    <span className='text-2xl font-extrabold'>{sale.items.reduce((acc, item) => acc + item.quantity, 0)}</span>
                </div>
            </div>

            <h2 className='text-2xl font-bold text-forest mb-4 border-b border-stoneGray pb-2'>Items Sold</h2>
            <div className='bg-white shadow-lg rounded-lg overflow-hidden'>
                <table className='min-w-full divide-y divide-stoneGray'>
                    <thead className='bg-forest text-stoneGray'>
                        <tr>
                            <th className='px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider'>Product ID</th>
                            <th className='px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider'>Quantity</th>
                            <th className='px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider'>Price Sold (Unit)</th>
                            <th className='px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider'>Subtotal</th>
                        </tr>
                    </thead>
                    <tbody className='bg-white divide-y divide-stoneGray/50'>
                         {sale.items.map((item, index) => (
                            <tr key={index} className='hover:bg-mint/10'>
                                <td className='px-6 py-4 whitespace-nowrap text-sm font-semibold text-forest'> 
                                    {item.id.name} 
                                </td> 
                                <td className='px-6 py-4 whitespace-nowrap text-sm text-charcoal'>
                                    {item.quantity}
                                </td>
                                <td className='px-6 py-4 whitespace-nowrap text-sm text-charcoal'>
                                    ${item.priceSold.toFixed(2)}
                                </td>
                                <td className='px-6 py-4 whitespace-nowrap text-sm font-semibold text-charcoal'>
                                    ${(item.priceSold * item.quantity).toFixed(2)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}