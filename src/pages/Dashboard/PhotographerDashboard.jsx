import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPhotos } from '../../redux/slices/photoSlice';
import PhotoCard from '../../components/PhotoCard';
import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const PhotographerDashboard = () => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { items: photos, status } = useSelector((state) => state.photos);

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchPhotos());
        }
    }, [status, dispatch]);

    // Filter photos for current user
    const myPhotos = photos.filter(p => p.photographerId === user?.id);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">My Photos</h1>
                    <p className="text-gray-500">Manage your portfolio and check status.</p>
                </div>
                <Link to="/dashboard/upload" className="btn-primary flex items-center space-x-2">
                    <Plus size={18} />
                    <span>Upload Photo</span>
                </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {myPhotos.map(photo => (
                    <PhotoCard key={photo.id} photo={photo} showStatus={true} showActions />
                ))}
                {myPhotos.length === 0 && (
                    <div className="col-span-full text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
                        <p className="text-gray-500">You haven't uploaded any photos yet.</p>
                        <Link to="/dashboard/upload" className="text-indigo-600 font-medium mt-2 inline-block">Upload your first photo</Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PhotographerDashboard;
