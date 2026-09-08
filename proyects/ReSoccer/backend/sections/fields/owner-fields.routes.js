import { Router } from "express";
import { getOwnerFieldsController } from "./owner-fields.controller.js";
import {authenticate} from "../../middleware/authentication.js";

const router = Router();

router.get("/owner", authenticate, getOwnerFieldsController);

export default router;