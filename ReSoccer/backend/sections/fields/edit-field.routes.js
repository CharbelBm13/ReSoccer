import { Router } from "express";
import { editFieldController } from "./edit-field.controller.js";

const router = Router();

router.put("/:field_id", editFieldController);

export default router;