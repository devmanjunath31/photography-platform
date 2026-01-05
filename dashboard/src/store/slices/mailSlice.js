// src/store/slices/mailSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from 'src/utils/axiosInstance';

// Async thunk to fetch mails from the API
export const fetchMails = createAsyncThunk('mails/fetchMails', async () => {
    const response = await axiosInstance.get('/get-mails');
    return response.data.data.message;
});

// Define the slice
const mailSlice = createSlice({
    name: 'mails',
    initialState: {
        mails: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchMails.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchMails.fulfilled, (state, action) => {
                state.mails = action.payload;
                state.loading = false;
            })
            .addCase(fetchMails.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    },
});

// Export the reducer to be used in the store
export default mailSlice.reducer;