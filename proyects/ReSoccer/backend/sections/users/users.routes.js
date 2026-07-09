import { Router } from "express";
import { getUsersController } from "./users.controller.js";
import { checkAdmin } from "../../middleware/checkAdmin.js";
import {authenticate} from "../../middleware/authentication.js";

const router = Router();

router.get("/",  authenticate, checkAdmin, getUsersController);

export default router;