import { Router } from "express";
import { forgotPassword, resetPassword } from "../controllers/authController.js";

const router = Router();

router.post("/EsqueciSenha", forgotPassword);
router.post("/RedefinirSenha/:token", resetPassword);

export default router;
