import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Trash2, MoreVertical } from 'lucide-react';
import { likePhoto, addComment, deletePhoto } from '../redux/slices/photoSlice';

const PhotoCard = ({ photo, showStatus, showActions }) => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const [showComments, setShowComments] = useState(false);
    const [commentText, setCommentText] = useState('');
    const [liked, setLiked] = useState(false);

    const handleLike = () => {
        if (!liked) {
            dispatch(likePhoto(photo.id));
            setLiked(true);
        }
    };

    const handleComment = (e) => {
        e.preventDefault();
        if (commentText.trim() && user) {
            dispatch(addComment({
                photoId: photo.id,
                comment: {
                    userId: user.id,
                    userName: user.name,
                    text: commentText
                }
            }));
            setCommentText('');
        }
    };

    const handleDelete = () => {
        if (confirm('Delete this photo?')) {
            dispatch(deletePhoto(photo.id));
        }
    };

    const canDelete = user && (user.id === photo.photographerId || user.role === 'admin');

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100"
        >
            {/* Image */}
            <div className="relative aspect-square overflow-hidden bg-gray-100">
                <img
                    src={photo.url}
                    alt={photo.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                />
                {showStatus && (
                    <div className="absolute top-3 right-3">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md shadow-sm ${
                            photo.status === 'approved' ? 'bg-green-500/90 text-white' :
                            photo.status === 'rejected' ? 'bg-red-500/90 text-white' :
                            'bg-yellow-500/90 text-white'
                        }`}>
                            {photo.status}
                        </span>
                    </div>
                )}
            </div>

            {/* Header */}
            <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                            <span className="text-xs font-bold">{photo.photographerName[0]}</span>
                        </div>
                        <span className="font-semibold text-sm">{photo.photographerName}</span>
                    </div>
                    {canDelete && (
                        <button onClick={handleDelete} className="text-red-500 hover:text-red-700">
                            <Trash2 size={18} />
                        </button>
                    )}
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-4 mb-3">
                    <button onClick={handleLike} className="flex items-center space-x-1 hover:text-red-500 transition-colors">
                        <Heart size={24} fill={liked ? 'currentColor' : 'none'} className={liked ? 'text-red-500' : ''} />
                    </button>
                    <button onClick={() => setShowComments(!showComments)} className="flex items-center space-x-1 hover:text-blue-500 transition-colors">
                        <MessageCircle size={24} />
                    </button>
                </div>

                {/* Likes */}
                <div className="font-semibold text-sm mb-2">{photo.likes} likes</div>

                {/* Caption */}
                <div className="text-sm mb-2">
                    <span className="font-semibold mr-2">{photo.photographerName}</span>
                    <span>{photo.description}</span>
                </div>

                {/* Comments */}
                <AnimatePresence>
                    {showComments && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="space-y-2 mb-3"
                        >
                            {photo.comments?.map((comment) => (
                                <div key={comment.id} className="text-sm">
                                    <span className="font-semibold mr-2">{comment.userName}</span>
                                    <span>{comment.text}</span>
                                </div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Add Comment */}
                {user && showComments && (
                    <form onSubmit={handleComment} className="flex items-center space-x-2 mt-3 pt-3 border-t">
                        <input
                            type="text"
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            placeholder="Add a comment..."
                            className="flex-1 text-sm border-none focus:ring-0 p-0"
                        />
                        <button type="submit" disabled={!commentText.trim()} className="text-blue-500 font-semibold text-sm disabled:opacity-50">
                            Post
                        </button>
                    </form>
                )}
            </div>
        </motion.div>
    );
};

export default PhotoCard;
