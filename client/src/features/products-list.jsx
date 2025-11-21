import { axiosInstance } from '../apis/axios.jsx';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { FaEllipsisVertical, FaBox, FaPlus } from 'react-icons/fa6';
import {FaSearch} from 'react-icons/fa'
import { useState } from 'react';
import OptionsCard from '../components/options-card'; // Adjust path as needed
import Modal from '../components/modal'; // Adjust path as needed

export default function ProductsList() {
    const [searchParams, setSearchParams] = useSearchParams();
    const search = searchParams.get('search') || '';
    const category = searchParams.get('category') || '';
    const page = parseInt(searchParams.get('page')) || 1;

    const [selectedProduct, setSelectedProduct] = useState(null);
    const [optionsOpen, setOptionsOpen] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [modalConfig, setModalConfig] = useState({});

    const getProducts = async () => {
        const response = await axiosInstance.get('/products', { 
            params: { search, category, page, limit: 10 } 
        });
        return response.data;
    };

    const handleSearchChange = (e) => {
        const newSearch = e.target.value;
        setSearchParams(prev => {
            const newParams = new URLSearchParams(prev);
            if (newSearch) {
                newParams.set('search', newSearch);
            } else {
                newParams.delete('search');
            }
            newParams.set('page', '1');
            return newParams;
        });
    };

    const handlePrev = () => {
        if (page > 1) {
            setSearchParams(prev => {
                const newParams = new URLSearchParams(prev);
                newParams.set('page', (page - 1).toString());
                return newParams;
            });
        }
    };

    const handleNext = () => {
        if (data && page < data.totalPages) {
            setSearchParams(prev => {
                const newParams = new URLSearchParams(prev);
                newParams.set('page', (page + 1).toString());
                return newParams;
            });
        }
    };

    const { data, isLoading, isError, error } = useQuery({
        queryFn: getProducts,
        queryKey: ['products', search, category, page],
        staleTime: 20000,
        keepPreviousData: true // Fixed typo: was keepPreviousValue
    });

    // Action handlers
    const handleView = (product) => {
        setSelectedProduct(product);
        setModalConfig({
            title: 'Product Details',
            content: renderProductDetails(product),
            execution: null,
            label: 'Close'
        });
        setModalOpen(true);
    };

    const handleEdit = (product) => {
        setSelectedProduct(product);
        setModalConfig({
            title: 'Edit Product',
            content: renderEditForm(product),
            execution: () => handleUpdateProduct(product._id),
            label: 'Update'
        });
        setModalOpen(true);
    };

    const handleDelete = (product) => {
        setSelectedProduct(product);
        setModalConfig({
            title: 'Confirm Deletion',
            content: <p>Are you sure you want to delete "{product.name}"? This action cannot be undone.</p>,
            execution: () => confirmDelete(product._id),
            label: 'Delete'
        });
        setModalOpen(true);
    };

    const confirmDelete = async (productId) => {
        try {
            await axiosInstance.delete(`/products/${productId}`);
            // Refetch products after deletion
            // You might want to use queryClient.invalidateQueries here
            window.location.reload(); // Simple reload for now
        } catch (error) {
            console.error('Delete error:', error);
        }
    };

    const handleUpdateProduct = async (productId) => {
        // Implement update logic here
        console.log('Updating product:', productId);
        setModalOpen(false);
    };

    const renderProductDetails = (product) => (
        <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="font-semibold text-charcoal">Product Name:</label>
                    <p className="text-forest font-bold">{product.name}</p>
                </div>
                <div>
                    <label className="font-semibold text-charcoal">Category:</label>
                    <p className="text-charcoal">{product.category || 'Uncategorized'}</p>
                </div>
                <div>
                    <label className="font-semibold text-charcoal">Original Stock:</label>
                    <p className="text-charcoal">{product.originalStock}</p>
                </div>
                <div>
                    <label className="font-semibold text-charcoal">Remaining Stock:</label>
                    <p className={`font-bold ${product.remainingStock < 10 ? 'text-danger' : 'text-leaf'}`}>
                        {product.remainingStock}
                    </p>
                </div>
                <div>
                    <label className="font-semibold text-charcoal">Original Price:</label>
                    <p className="text-charcoal">Tshs {product.originalPrice?.toLocaleString()}</p>
                </div>
                <div>
                    <label className="font-semibold text-charcoal">Selling Price:</label>
                    <p className="text-forest font-bold">Tshs {product.sellingPrice?.toLocaleString()}</p>
                </div>
            </div>
            {product.created_by && (
                <div>
                    <label className="font-semibold text-charcoal">Created By:</label>
                    <p className="text-charcoal">{product.created_by.name || 'User'}</p>
                </div>
            )}
        </div>
    );

    const renderEditForm = (product) => (
        <div className="space-y-3">
            <p>Edit form for product would go here...</p>
            {/* Add your product edit form fields here */}
        </div>
    );

    const toggleOptions = (productId) => {
        setOptionsOpen(optionsOpen === productId ? null : productId);
    };

    // Table content rendering
    let tableContent;
    if (isLoading) {
        tableContent = (
            <tr>
                <td colSpan="8" className="px-6 py-8 text-center">
                    <div className="text-lg font-semibold text-charcoal">Loading Products... ⏳</div>
                </td>
            </tr>
        );
    } else if (isError) {
        tableContent = (
            <tr>
                <td colSpan="8" className="px-6 py-8 text-center">
                    <div className="p-4 bg-danger/10 text-danger border border-danger rounded-lg">
                        An error occurred: {error.message}. Please try again later. 🤕
                    </div>
                </td>
            </tr>
        );
    } else if (!data?.products || data.products.length === 0) {
        tableContent = (
            <tr>
                <td colSpan="8" className="px-6 py-10 text-center">
                    <div className="text-xl text-charcoal">
                        No products found. Time to add some products! 🥳
                    </div>
                </td>
            </tr>
        );
    } else {
        tableContent = data.products.map(product => (
            <tr key={product._id} className="hover:bg-mint/20 transition duration-150">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-charcoal">
                    {product.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-charcoal">
                    {product.category || 'Uncategorized'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-charcoal">
                    {product.originalStock}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold">
                    <span className={`${product.remainingStock < 10 ? 'text-danger' : 'text-leaf'}`}>
                        {product.remainingStock}
                    </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-charcoal">
                    Tshs {product.originalPrice?.toLocaleString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-forest">
                    Tshs {product.sellingPrice?.toLocaleString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-charcoal">
                    {product.created_by?.name || 'User'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium relative">
                    <button 
                        onClick={() => toggleOptions(product._id)}
                        className="p-2 hover:bg-stoneGray/20 rounded-full transition-colors"
                    >
                        <FaEllipsisVertical className="text-charcoal" />
                    </button>
                    
                    {optionsOpen === product._id && (
                        <OptionsCard
                            isOpen={true}
                            onClose={() => setOptionsOpen(null)}
                            viewFunction={() => handleView(product)}
                            editFunction={() => handleEdit(product)}
                            deleteFunction={() => handleDelete(product)}
                        />
                    )}
                </td>
            </tr>
        ));
    }

    return (
        <div className="p-6">
            <header className="flex justify-between items-center mb-6 border-b border-stoneGray pb-3">
                <h1 className="text-3xl font-bold text-forest flex items-center gap-2">
                    <FaBox className="text-mint" /> Products Inventory 📦
                </h1>
                <button className="bg-mint text-forest font-bold py-2 px-4 rounded hover:bg-leaf transition duration-200 shadow-md flex items-center gap-1">
                    <FaPlus /> New Product
                </button>
            </header>

            <div className="flex gap-3 mb-6">
                <div className="relative flex-1">
                    <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stoneGray" />
                    <input 
                        type="search" 
                        placeholder="Search for products here..." 
                        className="search-input pl-10 w-full"
                        value={search}
                        onChange={handleSearchChange}
                    />
                </div>
                <button className="btn bg-forest hover:bg-leaf">
                    Search
                </button>
            </div>

            <div className="bg-white shadow-xl rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-stoneGray">
                    <thead className="bg-leaf text-stoneGray">
                        <tr>
                            <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                                Name
                            </th>
                            <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                                Category
                            </th>
                            <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                                Original Stock
                            </th>
                            <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                                Remaining Stock
                            </th>
                            <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                                Original Price
                            </th>
                            <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                                Selling Price
                            </th>
                            <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                                Created By
                            </th>
                            <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-stoneGray/50">
                        {tableContent}
                    </tbody>
                </table>
            </div>

            <div className="flex justify-between items-center mt-6">
                <button 
                    onClick={handlePrev} 
                    disabled={page === 1}
                    className={`btn ${page === 1 ? 'bg-stoneGray cursor-not-allowed' : 'bg-forest hover:bg-leaf'}`}
                >
                    Previous
                </button>
                
                <span className="text-charcoal font-semibold">
                    Page {page} of {data?.totalPages || 1}
                </span>
                
                <button 
                    onClick={handleNext} 
                    disabled={!data || page === data.totalPages}
                    className={`btn ${(!data || page === data.totalPages) ? 'bg-stoneGray cursor-not-allowed' : 'bg-forest hover:bg-leaf'}`}
                >
                    Next
                </button>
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