import { Router } from "express";
import { addFieldController } from "./add-field.controller.js";
import { checkAdmin } from "../../middleware/checkAdmin.js";
import {authenticate} from "../../middleware/authentication.js";

const router = Router();


router.post("/add", authenticate, checkAdmin, addFieldController);

export default router;