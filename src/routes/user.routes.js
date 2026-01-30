
import express from "express";
import { signupUser, deleteUser } from "../controllers/user.controller.js";
import { validateUser } from "../validations/user.validation.js";

const router = express.Router();

router.post("/signup", validateUser, signupUser);
router.delete("/:userId", deleteUser);

export default router;
