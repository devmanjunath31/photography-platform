import express from 'express';
import upload from '../middleware/multerMiddleware';
import { addClientAlbum, deleteClientAlbum, getClientAlbumsByService, updateClientAlbum, getClient } from '../controllers/clientAlbum/clientAlbum.controller';

const clientAlbumRouter = express.Router();

// Route to add a new client album
clientAlbumRouter.post(
    '/add-album',
    upload.fields([
        { name: 'images', maxCount: 20 },
        { name: 'videos', maxCount: 20 },
    ]),
    addClientAlbum
);

// Route to get client albums by service ID
clientAlbumRouter.get('/album/:serviceId', getClientAlbumsByService);

// Route to get all client albums
clientAlbumRouter.get('/albums', getClient);

// Route to update an existing client album
clientAlbumRouter.put('/album/:id',
    upload.fields([
        { name: 'images', maxCount: 20 },
        { name: 'videos', maxCount: 20 },
    ]),
    updateClientAlbum);

// Route to delete a client album
clientAlbumRouter.delete('/album/:id', deleteClientAlbum);

export default clientAlbumRouter;