import { Router } from "express";
import { register } from "./reg.controller.js";

const router = Router();

router.post("/", register);

export default router;