import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPhotos, updatePhotoStatus } from '../../redux/slices/photoSlice';
import { Check, X } from 'lucide-react';

const AdminDashboard = () => {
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

    const pendingPhotos = photos.filter(p => p.status === 'pending');
    const otherPhotos = photos.filter(p => p.status !== 'pending');

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Admin Overview</h1>
                <p className="text-gray-500">Review pending submissions and manage content.</p>
            </div>

            {/* Pending Reviews Section */}
            <section>
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    Pending Reviews
                    <span className="ml-2 bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded-full">{pendingPhotos.length}</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pendingPhotos.length === 0 ? (
                        <div className="col-span-full bg-white p-8 rounded-xl text-center text-gray-500 border border-gray-100">
                            All caught up! No pending photos.
                        </div>
                    ) : (
                        pendingPhotos.map(photo => (
                            <div key={photo.id} className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
                                <div className="aspect-video bg-gray-100 relative">
                                    <img src={photo.url} alt={photo.title} className="w-full h-full object-cover" />
                                </div>
                                <div className="p-4">
                                    <h3 className="font-semibold text-gray-900">{photo.title}</h3>
                                    <p className="text-sm text-gray-500">by {photo.photographerName}</p>
                                    <p className="text-sm text-gray-600 mt-2 line-clamp-2">{photo.description}</p>

                                    <div className="mt-4 flex space-x-2">
                                        <button
                                            onClick={() => handleStatusUpdate(photo.id, 'approved')}
                                            className="flex-1 bg-green-50 text-green-700 hover:bg-green-100 py-2 rounded-lg text-sm font-medium flex items-center justify-center transition-colors"
                                        >
                                            <Check size={16} className="mr-1" /> Approve
                                        </button>
                                        <button
                                            onClick={() => handleStatusUpdate(photo.id, 'rejected')}
                                            className="flex-1 bg-red-50 text-red-700 hover:bg-red-100 py-2 rounded-lg text-sm font-medium flex items-center justify-center transition-colors"
                                        >
                                            <X size={16} className="mr-1" /> Reject
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </section>

            {/* Recent Activity Table (Mock) */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100">
                    <h2 className="font-semibold text-gray-900">Recent Photos</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-500 font-medium">
                            <tr>
                                <th className="px-6 py-3">Photo</th>
                                <th className="px-6 py-3">Title</th>
                                <th className="px-6 py-3">Photographer</th>
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {otherPhotos.slice(0, 5).map(photo => (
                                <tr key={photo.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-3">
                                        <img src={photo.url} alt="" className="w-10 h-10 rounded object-cover" />
                                    </td>
                                    <td className="px-6 py-3 font-medium text-gray-900">{photo.title}</td>
                                    <td className="px-6 py-3 text-gray-500">{photo.photographerName}</td>
                                    <td className="px-6 py-3">
                                        <span className={`px-2 py-1 rounded text-xs font-medium ${photo.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                            }`}>
                                            {photo.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-3 text-gray-500">{photo.createdAt}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
};

export default AdminDashboard;
