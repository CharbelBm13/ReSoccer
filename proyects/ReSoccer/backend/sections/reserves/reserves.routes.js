import { Router } from "express";
import { reserveController } from "./reserves.controller.js";
import {authenticate} from "../../middleware/authentication.js";

const router = Router();
console.log("Reserves routes cargadas");
router.post("/",  authenticate, reserveController);

export default router;