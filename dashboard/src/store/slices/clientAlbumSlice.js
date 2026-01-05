import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from 'src/utils/axiosInstance';

// Async thunks for fetching, adding, editing, and deleting client albums

// Fetch client albums by service ID
export const fetchClientAlbums = createAsyncThunk('clientAlbums/fetch', async (serviceId) => {
    const response = await axiosInstance.get(`/album/${serviceId}`);
    return response.data.data;
});

// Fetch all client albums
export const fetchAllAlbums = createAsyncThunk('clientAlbums/get', async () => {
    const response = await axiosInstance.get('/albums');
    return response.data.data;
});

// Add a new client album
export const addClientAlbum = createAsyncThunk('clientAlbums/add', async (formData) => {
    const response = await axiosInstance.post('/add-album', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data;
});

// Update a client album by ID
export const updateClientAlbum = createAsyncThunk('clientAlbums/update', async ({ id, formData }) => {
    const response = await axiosInstance.put(`/album/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data;
});

// Delete a client album by ID
export const deleteClientAlbum = createAsyncThunk('clientAlbums/delete', async (id) => {
    const response = await axiosInstance.delete(`/album/${id}`);
    return id;
});

const clientAlbumSlice = createSlice({
    name: 'clientAlbums',
    initialState: {
        clientAlbums: [],
        status: 'idle',
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Fetch client albums by service ID
            .addCase(fetchClientAlbums.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchClientAlbums.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.clientAlbums = action.payload;
            })
            .addCase(fetchClientAlbums.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
            })
            // Fetch all albums
            .addCase(fetchAllAlbums.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchAllAlbums.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.clientAlbums = action.payload; // Assuming you want to replace the state with fetched data
            })
            .addCase(fetchAllAlbums.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
                state.clientAlbums = []; // Optionally reset albums on failure
            })
            // Add a client album
            .addCase(addClientAlbum.fulfilled, (state, action) => {
                state.clientAlbums.push(action.payload);
            })
            // Update a client album
            .addCase(updateClientAlbum.fulfilled, (state, action) => {
                const index = state.clientAlbums.findIndex((album) => album._id === action.payload._id);
                if (index !== -1) {
                    state.clientAlbums[index] = action.payload;
                }
            })
            // Delete a client album
            .addCase(deleteClientAlbum.fulfilled, (state, action) => {
                state.clientAlbums = state.clientAlbums.filter((album) => album._id !== action.payload);
            });
    },
});

export default clientAlbumSlice.reducer;
