import { Router } from "express";
import { getUser, googleLogin, signinEmail, signupEmail, verifyOtp, verifySigninOtp } from "../controllers/authController";
import { authenticate } from "../middleware/authmiddleware";

const router = Router();

router.post("/signup/email",signupEmail );
router.get("/user-detail",authenticate,getUser)
router.post("/signup/verify", verifyOtp);
router.post("/login/google", googleLogin);

router.post("/signin", signinEmail);
router.post("/verify-signin", verifySigninOtp);


export default router;