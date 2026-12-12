import { Router } from "express";
import { uniqueReservesOwnerController } from "./unique-reserves-owner.controller.js";
import {authenticate} from "../../middleware/authentication.js";

const router = Router();

router.get("/owner",  authenticate, uniqueReservesOwnerController);

export default router;