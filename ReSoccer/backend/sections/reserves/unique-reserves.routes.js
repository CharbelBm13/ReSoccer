import { Router } from "express";
import { uniqueReservesController } from "./unique-reserves.controller.js";
import {authenticate} from "../../middleware/authentication.js";

const router = Router();

router.get("/:id",  authenticate, uniqueReservesController);

export default router;