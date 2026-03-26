import {Router} from "express";
import isAuth from "../middlewares/isAuth.js";
import { createandEditShop, getMyShop } from "../controllers/shop.controller.js";
import upload from "../middlewares/multer.js";

const shopRouter=Router();


shopRouter.post("/create-edit",isAuth,upload.single("image"),createandEditShop)

shopRouter.get("/get-my",isAuth,getMyShop)

export default shopRouter;