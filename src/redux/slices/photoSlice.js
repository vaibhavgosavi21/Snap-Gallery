import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { photoService as mockApi } from '../../services/api';

export const fetchPhotos = createAsyncThunk('photos/fetchAll', async () => {
    const response = await mockApi.getPhotos();
    return response;
});

export const uploadPhoto = createAsyncThunk('photos/upload', async (photoData) => {
    const response = await mockApi.uploadPhoto(photoData);
    return response;
});

export const updatePhotoStatus = createAsyncThunk('photos/updateStatus', async ({ id, status }) => {
    const response = await mockApi.updateStatus(id, status);
    return response;
});

export const deletePhoto = createAsyncThunk('photos/delete', async (id) => {
    await mockApi.deletePhoto(id);
    return id;
});

export const likePhoto = createAsyncThunk('photos/like', async (id) => {
    const response = await mockApi.likePhoto(id);
    return response;
});

export const addComment = createAsyncThunk('photos/addComment', async ({ photoId, comment }) => {
    const response = await mockApi.addComment(photoId, comment);
    return response;
});

const photoSlice = createSlice({
    name: 'photos',
    initialState: {
        items: [],
        status: 'idle',
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchPhotos.pending, (state) => { state.status = 'loading'; })
            .addCase(fetchPhotos.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items = action.payload;
            })
            .addCase(fetchPhotos.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
            })
            .addCase(uploadPhoto.fulfilled, (state, action) => {
                state.items.push(action.payload);
            })
            .addCase(updatePhotoStatus.fulfilled, (state, action) => {
                const index = state.items.findIndex(p => p.id === action.payload.id);
                if (index !== -1) {
                    state.items[index].status = action.payload.status;
                }
            })
            .addCase(deletePhoto.fulfilled, (state, action) => {
                state.items = state.items.filter(p => p.id !== action.payload);
            })
            .addCase(likePhoto.fulfilled, (state, action) => {
                const index = state.items.findIndex(p => p.id === action.payload.id);
                if (index !== -1) {
                    state.items[index].likes = action.payload.likes;
                }
            })
            .addCase(addComment.fulfilled, (state, action) => {
                const index = state.items.findIndex(p => p.id === action.payload.photoId);
                if (index !== -1) {
                    state.items[index].comments.push(action.payload.comment);
                }
            });
    }
});

export default photoSlice.reducer;
