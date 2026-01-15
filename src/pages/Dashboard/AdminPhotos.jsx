import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPhotos, updatePhotoStatus, deletePhoto } from '../../redux/slices/photoSlice';
import { Check, X, Trash2, Filter, Search } from 'lucide-react';

const AdminPhotos = () => {
    const dispatch = useDispatch();
    const { items: photos, status } = useSelector((state) => state.photos);

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchPhotos());
        }
    }, [status, dispatch]);

    const handleStatusUpdate = (id, newStatus) => {
        dispatch(updatePhotoStatus({ id, status: newStatus }));
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this photo?')) {
            dispatch(deletePhoto(id));
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Manage Photos</h1>
                    <p className="text-gray-500">View and manage all uploaded content.</p>
                </div>
                {/* Search/Filter Bar */}
                <div className="flex gap-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search photos..."
                            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none w-64"
                        />
                    </div>
                    <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-600">
                        <Filter size={20} />
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-3">Photo</th>
                                <th className="px-6 py-3">Details</th>
                                <th className="px-6 py-3">Photographer</th>
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {photos.map(photo => (
                                <tr key={photo.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4">
                                        <div className="h-16 w-16 rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                                            <img src={photo.url} alt="" className="w-full h-full object-cover" />
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-gray-900">{photo.title}</div>
                                        <div className="text-gray-500 text-xs mt-1 truncate max-w-xs">{photo.description}</div>
                                        <div className="text-gray-400 text-xs mt-1">{photo.createdAt}</div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        {photo.photographerName}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${photo.status === 'approved' ? 'bg-green-50 text-green-700 border-green-100' :
                                                photo.status === 'pending' ? 'bg-yellow-50 text-yellow-700 border-yellow-100' :
                                                    'bg-red-50 text-red-700 border-red-100'
                                            }`}>
                                            {photo.status.charAt(0).toUpperCase() + photo.status.slice(1)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right space-x-2">
                                        {photo.status === 'pending' && (
                                            <>
                                                <button
                                                    onClick={() => handleStatusUpdate(photo.id, 'approved')}
                                                    className="p-1.5 text-green-600 hover:bg-green-50 rounded"
                                                    title="Approve"
                                                >
                                                    <Check size={18} />
                                                </button>
                                                <button
                                                    onClick={() => handleStatusUpdate(photo.id, 'rejected')}
                                                    className="p-1.5 text-red-600 hover:bg-red-50 rounded"
                                                    title="Reject"
                                                >
                                                    <X size={18} />
                                                </button>
                                            </>
                                        )}
                                        <button
                                            onClick={() => handleDelete(photo.id)}
                                            className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded"
                                            title="Delete"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {photos.length === 0 && (
                    <div className="text-center py-10 text-gray-500">
                        No photos found.
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminPhotos;
