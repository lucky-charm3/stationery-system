import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import {axiosInstance} from '../apis/axios.jsx';
import { FaMoneyBillTrendUp, FaEllipsisVertical } from "react-icons/fa6";
import {FaPlus} from "react-icons/fa"
import OptionsCard from '../components/options-card.jsx'; 
import Modal from '../components/modal.jsx'; 
import SaleForm from '../components/sale-form.jsx';

const fetchSales = async () => {
    const { data } = await axiosInstance.get('/sales');
    return data.sales;
};

const deleteSale = async (saleId) => {
    await axiosInstance.delete(`/sales/${saleId}`);
};

export default function Sales() {
    const { data: sales, isLoading, isError, error, refetch } = useQuery({
        queryKey: ['sales'],
        queryFn: fetchSales,
    });

    const [optionsOpen, setOptionsOpen] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [modalConfig, setModalConfig] = useState({});

    const handleView = (sale) => {
        setModalConfig({
            title: 'Sale Details',
            content: renderSaleDetails(sale),
            execution: null,
            label: 'Close'
        });
        setModalOpen(true);
    };

    const handleEdit = (sale) => {
    setModalConfig({
        title: 'Edit Sale',
        content: <SaleForm 
            sale={sale} 
            onSubmit={(formData) => handleUpdateSale(sale._id, formData)}
            onCancel={() => setModalOpen(false)}
        />,
        execution: null, 
        label: null      
    });
    setModalOpen(true);
};

      const handleAddSale = () => {
          setModalConfig({
              title: 'Add New Sale',
              content: <SaleForm 
                  onSubmit={handleCreateSale}
                  onCancel={() => setModalOpen(false)}
              />,
              execution: null, 
              label: null
          });
          setModalOpen(true);
      };

    const handleCreateSale = async (formData) => {
    try {
        const response = await axiosInstance.post('/sales', formData);
        
        if (response.status === 201) {
            await refetch();
            alert('Sale created successfully!');
            setModalOpen(false);
        } else {
            throw new Error('Failed to create sale');
        }
    } catch (error) {
        console.error('Error creating sale:', error);
        alert('Error creating sale. Please try again.');
    }
    };

    const handleDelete = (sale) => {
        setModalConfig({
            title: 'Confirm Deletion',
            content: <p>Are you sure you want to delete this sale? This action cannot be undone.</p>,
            execution: () => confirmDelete(sale._id),
            label: 'Delete'
        });
        setModalOpen(true);
    };

    const confirmDelete = async (saleId) => {
        try {
            await deleteSale(saleId);
            refetch();
            setModalOpen(false);
        } catch (error) {
            console.error('Delete error:', error);
        }
    };

   const handleUpdateSale = async (saleId, formData) => {
    try {
        const response = await axiosInstance.patch(`/sales/${saleId}`, formData);

        if (response.status === 200) {
            await refetch();
            alert('Sale updated successfully!');
            setModalOpen(false);
            setSelectedSale(null);
        } else {
            throw new Error('Failed to update sale');
        }
    } catch (error) {
        console.error('Error updating sale:', error);
        alert('Error updating sale. Please try again.');
    }
};

    const renderSaleDetails = (sale) => (
        <div className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="font-semibold">Sale ID:</label>
                    <p className="text-charcoal">{sale._id}</p>
                </div>
                <div>
                    <label className="font-semibold">Total Price:</label>
                    <p className="text-forest font-bold">Tshs {sale.totalPrice?.toLocaleString()}</p>
                </div>
                <div>
                    <label className="font-semibold">Profit:</label>
                    <p className="text-leaf font-bold">Tshs {sale.profit?.toLocaleString()}</p>
                </div>
                <div>
                    <label className="font-semibold">Date:</label>
                    <p className="text-charcoal">{new Date(sale.createdAt).toLocaleDateString()}</p>
                </div>
            </div>
            {sale.items && (
                <div>
                    <label className="font-semibold">Items:</label>
                    <ul className="mt-2 space-y-2">
                        {sale.items.map((item, index) => (
                            <li key={index} className="flex justify-between border-b pb-1">
                                <span>{item.id?.name || `Item ${index + 1}`}</span>
                                <span>Qty: {item.quantity} × Tshs {item.priceSold?.toLocaleString()}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );

    const toggleOptions = (saleId) => {
        setOptionsOpen(optionsOpen === saleId ? null : saleId);
    };

    if (isLoading) {
        return (
            <div className='flex items-center justify-center h-full text-lg font-semibold text-charcoal'>
                Loading Sales... ⏳
            </div>
        );
    }

    if (isError) {
        return (
            <div className='p-6 bg-danger/10 text-danger border border-danger rounded-lg'>
                An error occurred: {error.message}. Please try again later. 🤕
            </div>
        );
    }

    return (
        <div className='p-6'>
            <header className='flex justify-between items-center mb-6 border-b border-stoneGray pb-3'>
                <h1 className='text-3xl font-bold text-forest flex items-center gap-2'>
                    <FaMoneyBillTrendUp className='text-mint' /> Sales Control 
                </h1>
                <button onClick={handleAddSale}
                      className='bg-mint text-forest font-bold py-2 px-4 rounded hover:bg-leaf transition duration-200 shadow-md flex items-center gap-1'
>
                 <FaPlus /> New Sale
                  </button>
                 </header>
            
            <div className='bg-white shadow-xl rounded-lg overflow-hidden'>
                {sales.length === 0 ? (
                    <div className='p-10 text-center text-xl text-charcoal'>
                        No sales have been recorded yet. Time to sell some stationery! 🥳
                    </div>
                ) : (
                    <table className='min-w-full divide-y divide-stoneGray'>
                        <thead className='bg-leaf text-stoneGray'>
                            <tr>
                                <th className='px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider'>
                                    Sale ID
                                </th>
                                <th className='px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider'>
                                    Total Price
                                </th>
                                <th className='px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider'>
                                    Profit
                                </th>
                                <th className='px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider'>
                                    Date
                                </th>
                                <th className='px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider'>
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className='bg-white divide-y divide-stoneGray/50'>
                            {sales.map((sale) => (
                                <tr key={sale._id} className='hover:bg-mint/20 transition duration-150'>
                                    <td className='px-6 py-4 whitespace-nowrap text-sm font-medium text-charcoal'>
                                        {sale._id.substring(0, 8)}...
                                    </td>
                                    <td className='px-6 py-4 whitespace-nowrap text-sm text-charcoal font-semibold'>
                                        Tshs {sale.totalPrice?.toLocaleString()}
                                    </td>
                                    <td className='px-6 py-4 whitespace-nowrap text-sm text-leaf font-bold'>
                                        Tshs {sale.profit?.toLocaleString()}
                                    </td>
                                    <td className='px-6 py-4 whitespace-nowrap text-sm text-charcoal'>
                                        {new Date(sale.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className='px-6 py-4 whitespace-nowrap text-sm font-medium relative'>
                                        <button 
                                            onClick={() => toggleOptions(sale._id)}
                                            className='p-2 hover:bg-stoneGray/20 rounded-full transition-colors'
                                        >
                                            <FaEllipsisVertical className="text-charcoal" />
                                        </button>
                                        
                                        {optionsOpen === sale._id && (
                                            <OptionsCard
                                                isOpen={true}
                                                onClose={() => setOptionsOpen(null)}
                                                viewFunction={() => handleView(sale)}
                                                editFunction={() => handleEdit(sale)}
                                                deleteFunction={() => handleDelete(sale)}
                                            />
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            <Modal
                title={modalConfig.title}
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                content={modalConfig.content}
                execution={modalConfig.execution}
                label={modalConfig.label}
            />
        </div>
    );
}