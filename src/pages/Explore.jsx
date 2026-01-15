import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPhotos } from '../redux/slices/photoSlice';
import PhotoCard from '../components/PhotoCard';
import { Search, Filter } from 'lucide-react';

const Explore = () => {
    const dispatch = useDispatch();
    const { items: photos, status } = useSelector((state) => state.photos);
    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState('All');

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchPhotos());
        }
    }, [status, dispatch]);

    const filteredPhotos = photos.filter(p => {
        const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));

        // Only show approved photos in explore
        const matchesStatus = p.status === 'approved';
        const matchesCategory = category === 'All' || p.category === category;

        return matchesSearch && matchesStatus && matchesCategory;
    });

    const categories = ['All', 'Nature', 'City', 'People', 'Abstract'];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="mb-10 space-y-6">
                <h1 className="text-4xl font-bold text-gray-900">Explore</h1>

                {/* Search and Filter */}
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search by title or tags..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="input-field pl-10"
                        />
                    </div>
                    <div className="flex overflow-x-auto gap-2 pb-2 md:pb-0">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setCategory(cat)}
                                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${category === cat
                                        ? 'bg-black text-white'
                                        : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPhotos.map(photo => (
                    <PhotoCard key={photo.id} photo={photo} showActions />
                ))}
            </div>

            {filteredPhotos.length === 0 && (
                <div className="text-center py-20 text-gray-500">
                    <p>No photos found matching your criteria.</p>
                </div>
            )}
        </div>
    );
};

export default Explore;
