import { Router } from "express";
import { getFieldsController } from "./fields.controller.js";

const router = Router();

router.get("/", getFieldsController);

export default router;