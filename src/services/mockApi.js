import { USERS, PHOTOS } from '../utils/mockData';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

let photosStore = [...PHOTOS];

export const mockApi = {
    login: async (email, password) => {
        await delay(500);
        const user = USERS.find(u => u.email === email && u.password === password);
        if (!user) throw new Error('Invalid credentials');
        const { password: _, ...userWithoutPass } = user;
        return userWithoutPass;
    },

    register: async (userData) => {
        await delay(500);
        if (USERS.find(u => u.email === userData.email)) {
            throw new Error('User already exists');
        }
        const newUser = { ...userData, id: `u${Date.now()}`, role: 'photographer' };
        return newUser;
    },

    getPhotos: async () => {
        await delay(500);
        return [...photosStore];
    },

    uploadPhoto: async (photoData) => {
        await delay(1000);
        const newPhoto = {
            ...photoData,
            id: `p${Date.now()}`,
            status: 'pending',
            createdAt: new Date().toISOString().split('T')[0],
            likes: 0,
            comments: []
        };
        photosStore.push(newPhoto);
        return newPhoto;
    },

    updatePhotoStatus: async (photoId, status) => {
        await delay(300);
        return { id: photoId, status };
    },

    deletePhoto: async (photoId) => {
        await delay(300);
        photosStore = photosStore.filter(p => p.id !== photoId);
        return photoId;
    },

    likePhoto: async (photoId) => {
        await delay(200);
        const photo = photosStore.find(p => p.id === photoId);
        if (photo) {
            photo.likes += 1;
            return { id: photoId, likes: photo.likes };
        }
        throw new Error('Photo not found');
    },

    addComment: async (photoId, comment) => {
        await delay(300);
        const newComment = {
            id: `c${Date.now()}`,
            ...comment,
            createdAt: new Date().toISOString()
        };
        return { photoId, comment: newComment };
    }
};
