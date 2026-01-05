import express from 'express';
import {addImages, delImages, getImages } from '../controllers/resource/resource.controller';
import upload from '../middleware/multerMiddleware';

const resourceRouter = express.Router();


resourceRouter.get("/get-images", getImages);
resourceRouter.post("/add-images", upload.array('images', 10), addImages);
resourceRouter.delete("/delete-images/:id", delImages);

export default resourceRouter;