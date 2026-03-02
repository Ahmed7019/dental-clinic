import { Router } from "express";
import * as authController from "./auth.controller";
// import { validateRegister, validateLogin } from './auth.validation';

const router = Router();

router.post("/register", authController.register);
router.post("/login", authController.login);

export default router;
