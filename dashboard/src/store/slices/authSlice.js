// src/store/slices/authSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from 'src/utils/axiosInstance';

// Define the initial state
const initialState = {
  token: null,
  error: null,
  loading: false,
};

// Create the loginUser thunk
export const loginUser = createAsyncThunk('auth/loginUser', async ({ username, password }) => {
  const response = await axiosInstance.post('/login', { username, password });
  return response.data;
});

// Create the auth slice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      localStorage.removeItem('token');
      state.token = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        console.log("action", action)
        state.loading = false;
        state.token = action.payload.data.token;
        localStorage.setItem('token', action.payload.data.token);
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

// Export the logout action
export const { logout } = authSlice.actions;

// Export the reducer
export default authSlice.reducer;
