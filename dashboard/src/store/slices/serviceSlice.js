// src/store/slices/serviceSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from 'src/utils/axiosInstance';

// Thunk to fetch services
export const fetchServices = createAsyncThunk('services/fetchServices', async () => {
    const response = await axiosInstance.get('/get-services');
    return response.data.data;
});

// Thunk to add a service
export const addService = createAsyncThunk('services/addService', async (serviceData) => {
    const response = await axiosInstance.post('/add-service', serviceData);
    return response.data.data; // Return the added service
});

// Thunk to delete a service
export const deleteService = createAsyncThunk('services/deleteService', async (serviceId) => {
    await axiosInstance.delete(`/delete-service/${serviceId}`);
    return serviceId; // Return the ID of the deleted service
});

// Thunk to update a service
export const updateService = createAsyncThunk('services/updateService', async ({ id, serviceData }) => {
    const response = await axiosInstance.put(`/update-service/${id}`, serviceData);
    return response.data.data; // Return the updated service
});


// Other Services Thunks----------------------------------->

// Thunk to fetch other services
export const fetchOtherServices = createAsyncThunk('services/fetchOtherServices', async () => {
    const response = await axiosInstance.get('/get-other-services');
    return response.data.data;
});

// Thunk to add an other service
export const addOtherService = createAsyncThunk('services/addOtherService', async (serviceData) => {
    const response = await axiosInstance.post('/add-other-service', serviceData);
    return response.data.data; // Return the added other service
});

// Thunk to delete an other service
export const deleteOtherService = createAsyncThunk('services/deleteOtherService', async (otherServiceId) => {
    await axiosInstance.delete(`/delete-other-service/${otherServiceId}`);
    return otherServiceId; // Return the ID of the deleted other service
});

// Thunk to update an other service
export const updateOtherService = createAsyncThunk('services/updateOtherService', async ({ id, serviceData }) => {
    const response = await axiosInstance.put(`/update-other-service/${id}`, serviceData);
    return response.data.data; // Return the updated other service
});

const serviceSlice = createSlice({
    name: 'services',
    initialState: {
        services: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchServices.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchServices.fulfilled, (state, action) => {
                state.loading = false;
                state.services = action.payload;
            })
            .addCase(fetchServices.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(addService.fulfilled, (state, action) => {
                state.services.push(action.payload);
            })
            .addCase(deleteService.fulfilled, (state, action) => {
                state.services = state.services.filter((service) => service.id !== action.payload);
            })
            .addCase(updateService.fulfilled, (state, action) => {
                const index = state.services.findIndex((service) => service.id === action.payload.id);
                if (index !== -1) {
                    state.services[index] = action.payload;
                }
            })

            // Other Services Reducers
            .addCase(fetchOtherServices.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchOtherServices.fulfilled, (state, action) => {
                state.loading = false;
                state.otherServices = action.payload;
            })
            .addCase(fetchOtherServices.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(addOtherService.fulfilled, (state, action) => {
                state.otherServices.push(action.payload);
            })
            .addCase(deleteOtherService.fulfilled, (state, action) => {
                state.otherServices = state.otherServices.filter((service) => service.id !== action.payload);
            })
            .addCase(updateOtherService.fulfilled, (state, action) => {
                const index = state.otherServices.findIndex((service) => service.id === action.payload.id);
                if (index !== -1) {
                    state.otherServices[index] = action.payload;
                }
            });
    },
});

export default serviceSlice.reducer;