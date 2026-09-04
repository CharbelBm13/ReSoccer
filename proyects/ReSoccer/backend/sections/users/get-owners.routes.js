import { Router } from "express";
import { getOwnersController } from "./get-owners.controller.js";
import { checkAdmin } from "../../middleware/checkAdmin.js";
import {authenticate} from "../../middleware/authentication.js";

const router = Router();

router.get("/owners",  authenticate, checkAdmin, getOwnersController);

export default router;