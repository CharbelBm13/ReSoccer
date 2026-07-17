import { Router } from "express";
import { deleteUsersController } from "./delete-users.controller.js";
import { checkAdmin } from "../../middleware/checkAdmin.js";
import {authenticate} from "../../middleware/authentication.js";

const router = Router();

router.delete("/:id",  authenticate, checkAdmin, deleteUsersController);

export default router;