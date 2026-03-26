import {Router} from "express";
import isAuth from "../middlewares/isAuth";
import { addItem, editItem} from "../controllers/item.controller";
import upload from "../middlewares/multer";


const itemRouter=Router();

itemRouter.post("/add-item",isAuth,upload.single("image"),addItem);
itemRouter.post("/edit-item/:id",isAuth,upload.single("image"),editItem);


export default itemRouter;
