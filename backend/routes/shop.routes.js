import {Router} from "express";
import isAuth from "../middlewares/isAuth";
import { createandEditShop } from "../controllers/shop.controller";
import upload from "../middlewares/multer";

const shopRouter=Router();


shopRouter.post("/create-edit",isAuth,upload.single("image"),createandEditShop)

export default shopRouter;