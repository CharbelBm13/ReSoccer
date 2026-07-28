import { Router } from "express";
import { getReservesController } from "./get-reserves.controller.js";

const router = Router();

router.get("/", getReservesController);

export default router;