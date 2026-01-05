import { Router } from 'express';
import upload from '../middleware/multerMiddleware';
import { getThought, addThought, updateThought, delThought } from '../controllers/opinion/opinion.controller';


const opinionRouter = Router();

opinionRouter.get("/get-opinion", getThought);
opinionRouter.post("/add-opinion", upload.array('images', 10), addThought);
opinionRouter.put("/update-opinion/:id", upload.array('images', 10), updateThought);
opinionRouter.delete("/delete-opinion/:id", delThought);


export default opinionRouter;