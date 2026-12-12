import { Router } from "express";
import { editUsersController } from "./edit-users.controller.js";
import { checkAdmin } from "../../middleware/checkAdmin.js";
import {authenticate} from "../../middleware/authentication.js";

const router = Router();

router.put("/:id",  authenticate, checkAdmin, editUsersController);

export default router;