import express, { Router } from "express";
import {
    getUserProfile,
    getUserById,
    deleteUser,
} from "../../../config/firebaseConfig"; 

const router: Router = express.Router();

router.get("/profile", getUserProfile);

router.get("/:id", getUserById);

router.delete("/:id", deleteUser);

export default router;
