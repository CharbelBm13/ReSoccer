import { Router } from "express";
import { getImagesController } from "./images.controller.js";

const router = Router();

router.get("/", getImagesController);

export default router;