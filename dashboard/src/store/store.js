import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import mailReducer from './slices/mailSlice';
import imagesReducer from './slices/imagesSlice';
import serviceReducer from './slices/serviceSlice';
import testimonialReducer from './slices/testimonialSlice';
import clientAlbumReducer from './slices/clientAlbumSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    mails: mailReducer,
    images: imagesReducer,
    services: serviceReducer,
    testimonial: testimonialReducer,
    clientAlbums: clientAlbumReducer,
  },
});

export default store;