import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { axiosInstance } from '../apis/axios.jsx';
import { FaUserPlus, FaEllipsisVertical, FaUserGear, FaUsers } from 'react-icons/fa6';
import OptionsCard from '../components/options-card.jsx';
import Modal from '../components/modal.jsx'; // Adjust path as needed

const fetchUsers = async () => {
    const { data } = await axiosInstance.get('/users'); 
    return data.users;
};

export default function UsersList() {
    const navigate = useNavigate(); 
    const [openMenuId, setOpenMenuId] = useState(null); 
    const [modalOpen, setModalOpen] = useState(false);
    const [modalConfig, setModalConfig] = useState({});
    const [selectedUser, setSelectedUser] = useState(null);
    
    const { data: users, isLoading, isError, error, refetch } = useQuery({
        queryKey: ['users'],
        queryFn: fetchUsers,
    });

    const handleView = (user) => {
        setSelectedUser(user);
        setModalConfig({
            title: 'User Details',
            content: renderUserDetails(user),
            execution: null,
            label: 'Close'
        });
        setModalOpen(true);
    };
    
    const handleEdit = (user) => {
        setSelectedUser(user);
        setModalConfig({
            title: 'Edit User',
            content: renderEditForm(user),
            execution: () => handleUpdateUser(user._id),
            label: 'Update'
        });
        setModalOpen(true);
    };

    const handleDelete = (user) => {
        setSelectedUser(user);
        setModalConfig({
            title: 'Confirm Deletion',
            content: <p>Are you sure you want to delete user "{user.name}"? This action cannot be undone.</p>,
            execution: () => confirmDelete(user._id),
            label: 'Delete'
        });
        setModalOpen(true);
    };

    const confirmDelete = async (userId) => {
        try {
            await axiosInstance.delete(`/users/${userId}`);
            refetch(); // Refresh the users list
            setModalOpen(false);
        } catch (error) {
            console.error('Delete error:', error);
            alert('Failed to delete user. Please try again.');
        }
    };

    const handleUpdateUser = async (userId) => {
        try {
            // Implement your update logic here
            console.log('Updating user:', userId);
            setModalOpen(false);
        } catch (error) {
            console.error('Update error:', error);
        }
    };

    const handleCreateUser = () => {
        navigate('/dashboard/users/new');
    };

    const renderUserDetails = (user) => (
        <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="font-semibold text-charcoal">Full Name:</label>
                    <p className="text-forest font-bold">{user.name}</p>
                </div>
                <div>
                    <label className="font-semibold text-charcoal">Phone Number:</label>
                    <p className="text-charcoal">{user.phoneNumber}</p>
                </div>
                <div>
                    <label className="font-semibold text-charcoal">Role:</label>
                    <p className={`font-bold ${
                        user.role === 'Admin' ? 'text-danger' : 
                        user.role === 'Boss' ? 'text-forest' : 'text-leaf'
                    }`}>
                        {user.role}
                    </p>
                </div>
                <div>
                    <label className="font-semibold text-charcoal">User ID:</label>
                    <p className="text-charcoal text-sm font-mono">{user._id}</p>
                </div>
            </div>
            {user.createdAt && (
                <div>
                    <label className="font-semibold text-charcoal">Joined Date:</label>
                    <p className="text-charcoal">{new Date(user.createdAt).toLocaleDateString()}</p>
                </div>
            )}
        </div>
    );

    const renderEditForm = (user) => (
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-charcoal mb-1">
                    Full Name
                </label>
                <input
                    type="text"
                    defaultValue={user.name}
                    className="w-full px-3 py-2 border border-stoneGray rounded-md focus:outline-none focus:ring-2 focus:ring-mint"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-charcoal mb-1">
                    Phone Number
                </label>
                <input
                    type="tel"
                    defaultValue={user.phoneNumber}
                    className="w-full px-3 py-2 border border-stoneGray rounded-md focus:outline-none focus:ring-2 focus:ring-mint"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-charcoal mb-1">
                    Role
                </label>
                <select
                    defaultValue={user.role}
                    className="w-full px-3 py-2 border border-stoneGray rounded-md focus:outline-none focus:ring-2 focus:ring-mint"
                >
                    <option value="Worker">Worker</option>
                    <option value="Boss">Boss</option>
                    <option value="Admin">Admin</option>
                </select>
            </div>
        </div>
    );

    // Table content rendering
    let tableContent;
    if (isLoading) {
        tableContent = (
            <tr>
                <td colSpan="5" className="px-6 py-8 text-center">
                    <div className="text-lg font-semibold text-charcoal">Loading Users... ⏳</div>
                </td>
            </tr>
        );
    } else if (isError) {
        tableContent = (
            <tr>
                <td colSpan="5" className="px-6 py-8 text-center">
                    <div className="p-4 bg-danger/10 text-danger border border-danger rounded-lg">
                        Error fetching users: {error.message} 💔
                    </div>
                </td>
            </tr>
        );
    } else if (!users || users.length === 0) {
        tableContent = (
            <tr>
                <td colSpan="5" className="px-6 py-10 text-center">
                    <div className="text-xl text-charcoal">
                        No users found. Time to create some users! 👥
                    </div>
                </td>
            </tr>
        );
    } else {
        tableContent = users.map((user) => (
            <tr key={user._id} className="hover:bg-mint/20 transition duration-150">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-charcoal">
                    {user.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-charcoal">
                    {user.phoneNumber}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={`font-bold ${
                        user.role === 'Admin' ? 'text-danger' : 
                        user.role === 'Boss' ? 'text-forest' : 'text-leaf'
                    }`}>
                        {user.role}
                    </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-charcoal">
                    {new Date(user.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium relative">
                    <button 
                        onClick={() => setOpenMenuId(openMenuId === user._id ? null : user._id)}
                        className="p-2 hover:bg-stoneGray/20 rounded-full transition-colors"
                    >
                        <FaEllipsisVertical className="text-charcoal" />
                    </button>

                    {openMenuId === user._id && (
                        <OptionsCard
                            isOpen={true}
                            onClose={() => setOpenMenuId(null)}
                            viewFunction={() => handleView(user)}
                            editFunction={() => handleEdit(user)}
                            deleteFunction={() => handleDelete(user)}
                        />
                    )}
                </td>
            </tr>
        ));
    }

    return (
        <div className='p-6'>
            {/* Header */}
            <header className="flex justify-between items-center mb-6 border-b border-stoneGray pb-3">
                <h1 className="text-3xl font-bold text-forest flex items-center gap-2">
                    <FaUsers className="text-mint" /> Users Management 👥
                </h1>
                <button 
                    onClick={handleCreateUser}
                    className="bg-mint text-forest font-bold py-2 px-4 rounded hover:bg-leaf transition duration-200 shadow-md flex items-center gap-1"
                >
                    <FaUserPlus /> New User
                </button>
            </header>

            {/* Users Table */}
            <div className="bg-white shadow-xl rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-stoneGray">
                    <thead className="bg-leaf text-stoneGray">
                        <tr>
                            <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                                Full Name
                            </th>
                            <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                                Phone Number
                            </th>
                            <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                                Role
                            </th>
                            <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                                Joined Date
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

            {/* Stats Summary */}
            {users && users.length > 0 && (
                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-mint/20 p-4 rounded-lg border-l-4 border-mint">
                        <div className="flex justify-between items-center">
                            <h3 className="text-sm font-medium text-charcoal uppercase">Total Users</h3>
                            <FaUsers className="text-mint text-xl" />
                        </div>
                        <p className="text-3xl font-extrabold text-forest mt-2">
                            {users.length}
                        </p>
                    </div>
                    <div className="bg-leaf/20 p-4 rounded-lg border-l-4 border-leaf">
                        <div className="flex justify-between items-center">
                            <h3 className="text-sm font-medium text-charcoal uppercase">Admins</h3>
                            <FaUserGear className="text-leaf text-xl" />
                        </div>
                        <p className="text-3xl font-extrabold text-forest mt-2">
                            {users.filter(user => user.role === 'Admin').length}
                        </p>
                    </div>
                    <div className="bg-forest/20 p-4 rounded-lg border-l-4 border-forest">
                        <div className="flex justify-between items-center">
                            <h3 className="text-sm font-medium text-charcoal uppercase">Workers</h3>
                            <FaUserGear className="text-forest text-xl" />
                        </div>
                        <p className="text-3xl font-extrabold text-forest mt-2">
                            {users.filter(user => user.role === 'Worker').length}
                        </p>
                    </div>
                </div>
            )}

            {/* Modal for actions */}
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