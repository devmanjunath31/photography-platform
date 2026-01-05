import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from 'src/utils/axiosInstance';

// Async thunks for fetching, adding, editing, and deleting testimonials
export const fetchTestimonials = createAsyncThunk('testimonials/fetch', async () => {
    const response = await axiosInstance.get('/get-opinion');
    return response.data.data.opinion;
});

export const addTestimonial = createAsyncThunk('testimonials/add', async (formData) => {
    const response = await axiosInstance.post('/add-opinion', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data;
});

export const updateTestimonial = createAsyncThunk('testimonials/update', async ({ id, formData }) => {
    const response = await axiosInstance.put(`/update-opinion/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data;
});

export const deleteTestimonial = createAsyncThunk('testimonials/delete', async (id) => {
    const response = await axiosInstance.delete(`/delete-opinion/${id}`);
    return id;
});

const testimonialSlice = createSlice({
    name: 'testimonials',
    initialState: {
        testimonials: [],
        status: 'idle',
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchTestimonials.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchTestimonials.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.testimonials = action.payload;
            })
            .addCase(fetchTestimonials.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
            })
            .addCase(addTestimonial.fulfilled, (state, action) => {
                state.testimonials.push(action.payload);
            })
            .addCase(updateTestimonial.fulfilled, (state, action) => {
                const index = state.testimonials.findIndex((testimonial) => testimonial._id === action.payload._id);
                if (index !== -1) {
                state.testimonials[index] = action.payload;
                }
            })
            .addCase(deleteTestimonial.fulfilled, (state, action) => {
                state.testimonials = state.testimonials.filter((testimonial) => testimonial._id !== action.payload);
            });
    },
});

export default testimonialSlice.reducer;