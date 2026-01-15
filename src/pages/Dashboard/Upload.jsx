import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { uploadPhoto } from '../../redux/slices/photoSlice';
import { Upload as UploadIcon, Image as ImageIcon, Loader, Link as LinkIcon } from 'lucide-react';

const Upload = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'Travel',
        url: ''
    });
    const [preview, setPreview] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [uploadMode, setUploadMode] = useState('device'); // 'device' or 'url'

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        if (name === 'url') {
            setPreview(value);
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
                setFormData(prev => ({ ...prev, url: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.url) {
            alert('Please select an image');
            return;
        }
        setSubmitting(true);

        try {
            await dispatch(uploadPhoto({
                ...formData,
                photographerId: user?.id || 'u1',
                photographerName: user?.name || 'Current User',
                tags: [formData.category.toLowerCase()]
            })).unwrap();

            alert('Photo uploaded successfully!');
            navigate('/dashboard');
        } catch (error) {
            console.error('Failed to upload:', error);
            alert('Upload failed. Please try again.');
            setSubmitting(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Upload New Photo</h1>
                <p className="text-gray-500">Share your latest work with the community.</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Title */}
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                            Photo Title
                        </label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            required
                            value={formData.title}
                            onChange={handleChange}
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2.5 px-3 border"
                            placeholder="e.g. Sunset in Paris"
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                            Description
                        </label>
                        <textarea
                            id="description"
                            name="description"
                            rows={3}
                            required
                            value={formData.description}
                            onChange={handleChange}
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 a py-2.5 px-3 border"
                            placeholder="Tell us about this shot..."
                        />
                    </div>

                    {/* Category */}
                    <div>
                        <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                            Category
                        </label>
                        <select
                            id="category"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2.5 px-3 border"
                        >
                            <option>Travel</option>
                            <option>Nature</option>
                            <option>City</option>
                            <option>People</option>
                            <option>Abstract</option>
                            <option>Animals</option>
                        </select>
                    </div>

                    {/* Upload Mode Toggle */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Upload Method</label>
                        <div className="flex gap-2">
                            <button
                                type="button"
                                onClick={() => setUploadMode('device')}
                                className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                                    uploadMode === 'device'
                                        ? 'bg-indigo-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                            >
                                <ImageIcon className="inline mr-2" size={18} />
                                From Device
                            </button>
                            <button
                                type="button"
                                onClick={() => setUploadMode('url')}
                                className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                                    uploadMode === 'url'
                                        ? 'bg-indigo-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                            >
                                <LinkIcon className="inline mr-2" size={18} />
                                From URL
                            </button>
                        </div>
                    </div>

                    {/* Upload from Device */}
                    {uploadMode === 'device' && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Choose Image
                            </label>
                            <div className="flex items-center justify-center w-full">
                                <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                        <UploadIcon className="w-10 h-10 mb-3 text-gray-400" />
                                        <p className="mb-2 text-sm text-gray-500">
                                            <span className="font-semibold">Click to upload</span> or drag and drop
                                        </p>
                                        <p className="text-xs text-gray-500">PNG, JPG, JPEG (MAX. 10MB)</p>
                                    </div>
                                    <input
                                        type="file"
                                        className="hidden"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        required={uploadMode === 'device' && !formData.url}
                                    />
                                </label>
                            </div>
                        </div>
                    )}

                    {/* Upload from URL */}
                    {uploadMode === 'url' && (
                        <div>
                            <label htmlFor="url" className="block text-sm font-medium text-gray-700 mb-1">
                                Image URL
                            </label>
                            <div className="mt-1 flex rounded-md shadow-sm">
                                <input
                                    type="url"
                                    name="url"
                                    id="url"
                                    required={uploadMode === 'url'}
                                    value={formData.url}
                                    onChange={handleChange}
                                    className="flex-1 rounded-none rounded-l-lg border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 py-2.5 px-3 border"
                                    placeholder="https://example.com/image.jpg"
                                />
                                <button
                                    type="button"
                                    className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-gray-300 bg-gray-50 text-gray-500 text-sm hover:bg-gray-100"
                                    onClick={() => {
                                        const randomUrl = 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80';
                                        setFormData(prev => ({ ...prev, url: randomUrl }));
                                        setPreview(randomUrl);
                                    }}
                                >
                                    Use Random
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Preview */}
                    {preview && (
                        <div className="mt-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Preview</label>
                            <div className="aspect-video w-full rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                                <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    )}

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={submitting}
                            className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {submitting ? (
                                <>
                                    <Loader className="animate-spin -ml-1 mr-2 h-5 w-5" />
                                    Uploading...
                                </>
                            ) : (
                                <>
                                    <UploadIcon className="-ml-1 mr-2 h-5 w-5" />
                                    Upload Photo
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Upload;
