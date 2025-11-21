import { useQuery } from '@tanstack/react-query';
import {axiosInstance} from '../apis/axios.js';
import { FaUsers, FaBox, FaMoneyBillWave, FaChartLine } from 'react-icons/fa6';

const fetchSalesSummary = async () => {
    const { data } = await axiosInstance.get('/sales/summary'); 
    return data.data;
};

const fetchUserCount = async () => {
    const { data } = await axiosInstance.get('/users'); 
    return data.users.length; 
};

const fetchProductCount = async () => {
    const { data } = await axiosInstance.get('/products');
    return data.products.length; 
};


function StatCard({ title, value, colorClass,icon:Icon }) {
    return (
        <div className={`flex flex-col p-5 bg-white shadow-xl rounded-lg border-l-4 ${colorClass}`}>
            <div className='flex items-center justify-between'>
                <h1 className='text-md font-medium text-charcoal uppercase'>{title}</h1>
                <Icon className={`text-2xl ${colorClass.replace('border-', 'text-')}`} />
            </div>
            <span className='text-3xl font-extrabold text-forest mt-2'>
                {value}
            </span>
        </div>
    );
}


export default function Home() {
    const { data: salesStats, isLoading: isSalesLoading, isError: isSalesError } = useQuery({
        queryKey: ['salesSummary'],
        queryFn: fetchSalesSummary,
    });

    const { data: userCount, isLoading: isUsersLoading, isError: isUsersError } = useQuery({
        queryKey: ['userCount'],
        queryFn: fetchUserCount,
    });

    const { data: productCount, isLoading: isProductsLoading, isError: isProductsError } = useQuery({
        queryKey: ['productCount'],
        queryFn: fetchProductCount,
    });

    const isLoading = isSalesLoading || isUsersLoading || isProductsLoading;
    const isError = isSalesError || isUsersError || isProductsError;

    const formatCurrency = (amount) => `Tshs ${Number(amount).toLocaleString('en-US')}`;

    if (isLoading) {
        return <div className='p-6 text-xl font-semibold text-leaf'>Loading Dashboard Data... ⏳</div>;
    }

    if (isError) {
        return <div className='p-6 text-xl font-semibold text-danger bg-danger/10 border border-danger rounded-lg'>Oops! Failed to fetch dashboard data. Check your network or backend. 🐛</div>;
    }

    const today = salesStats?.today || { revenue: 0, profit: 0 };
    const week = salesStats?.week || { revenue: 0, profit: 0 };
    const month = salesStats?.month || { revenue: 0, profit: 0 };

    return (
        <div className='p-6'>
            <h1 className='text-3xl font-bold text-forest mb-6'>Dashboard Overview 🌟</h1>
            
            <h2 className='text-2xl font-semibold uppercase text-charcoal mb-4'>General Statistics</h2>
            
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>

                <StatCard 
                    title='Total Users' 
                    value={userCount ?? 0}
                    icon={FaUsers} 
                    colorClass='border-mint'
                />

                <StatCard 
                    title='Total Products' 
                    value={productCount ?? 0} 
                    icon={FaBox} 
                    colorClass='border-leaf'
                />
            </div>

            <h2 className='text-2xl font-semibold uppercase text-charcoal mt-8 mb-4'>Sales & Profit Summary</h2>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
                <StatCard 
                    title='Today Sales' 
                    value={formatCurrency(today.revenue)} 
                    icon={FaMoneyBillWave} 
                    colorClass='border-forest'
                />
                
                <StatCard 
                    title='Today Profit' 
                    value={formatCurrency(today.profit)} 
                    icon={FaChartLine} 
                    colorClass='border-mint'
                />
                
                <StatCard 
                    title='Weekly Sales' 
                    value={formatCurrency(week.revenue)} 
                    icon={FaMoneyBillWave} 
                    colorClass='border-forest'
                />
                
                <StatCard 
                    title='Weekly Profit' 
                    value={formatCurrency(week.profit)} 
                    icon={FaChartLine} 
                    colorClass='border-mint'
                />
                
                <StatCard 
                    title='Monthly Sales' 
                    value={formatCurrency(month.revenue)} 
                    icon={FaMoneyBillWave} 
                    colorClass='border-forest'
                />
                
                <StatCard 
                    title='Monthly Profit' 
                    value={formatCurrency(month.profit)} 
                    icon={FaChartLine} 
                    colorClass='border-mint'
                />
            </div>
        </div>
    );
}