import express, { Router } from "express";
import { setCustomClaims, getUserDetails } from "../controllers/adminController";

const router: Router = express.Router();

router.post("/setCustomClaims", setCustomClaims);
router.get("/users/:uid", getUserDetails);

export default router;
