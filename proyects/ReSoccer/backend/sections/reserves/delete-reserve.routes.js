import { Router } from "express";
import { deleteReserveController } from "./delete-reserve.controller.js";

const router = Router();

router.delete("/:id", deleteReserveController);

export default router;