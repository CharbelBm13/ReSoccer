import { Router } from "express";
import { login } from "./log.controller.js";
import { register } from "./reg.controller.js";

const router = Router();

router.post("/login", login);
router.post("/register", register);

export default router;