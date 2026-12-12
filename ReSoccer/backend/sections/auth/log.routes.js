import { Router } from "express";
import { login } from "./log.controller.js";

const router = Router();

router.post("/", login);

export default router;