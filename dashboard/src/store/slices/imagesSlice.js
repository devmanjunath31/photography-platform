// src/store/slices/imagesSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from 'src/utils/axiosInstance';

// Thunk to fetch images
export const fetchImages = createAsyncThunk('images/fetchImages', async () => {
    const response = await axiosInstance.get('/get-images');
    return response.data.data;
});

// Thunk to add an image
export const addImage = createAsyncThunk('images/addImage', async (formData) => {
    const response = await axiosInstance.post('/add-images', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data; // Assuming the response includes the added image
});

// Thunk to delete an image
export const deleteImage = createAsyncThunk('images/deleteImage', async (imageId) => {
    const response = await axiosInstance.delete(`/delete-images/${imageId}`);
    return imageId;
});

const imagesSlice = createSlice({
    name: 'images',
    initialState: {
        images: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Fetch images
            .addCase(fetchImages.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchImages.fulfilled, (state, action) => {
                state.loading = false;
                state.images = action.payload;
            })
            .addCase(fetchImages.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            // Add image
            .addCase(addImage.fulfilled, (state, action) => {
                state.images.push(action.payload);
            })
            .addCase(addImage.rejected, (state, action) => {
                state.error = action.error.message;
            })
            // Delete image
            .addCase(deleteImage.fulfilled, (state, action) => {
                state.images = state.images.filter((image) => image.id !== action.payload);
            })
            .addCase(deleteImage.rejected, (state, action) => {
                state.error = action.error.message;
            });
    },
});

export default imagesSlice.reducer;