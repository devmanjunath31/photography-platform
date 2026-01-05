import { Router } from 'express';
import upload from '../middleware/multerMiddleware';
import {
    addService, getServices, updateService, deleteService,
    addOtherService, deleteOtherService, getOtherServices, updateOtherService
} from '../controllers/services/service.controller';

const serviceRouter = Router();

//Regular services
serviceRouter.post("/add-service", upload.array('images', 10), addService);

serviceRouter.get("/get-services", getServices);

serviceRouter.put("/update-service/:id", upload.array('images', 10), updateService);

serviceRouter.delete("/delete-service/:id", deleteService);



//Other services
serviceRouter.post("/add-other-service", upload.array('files', 10), addOtherService);

serviceRouter.get("/get-other-services", getOtherServices);

serviceRouter.put("/update-other-service/:id", upload.array('files', 10), updateOtherService);

serviceRouter.delete("/delete-other-service/:id", deleteOtherService);

export default serviceRouter;
