import express from "express";
// import { getAllUsers, createUser } from "../controllers/userController.js";
import {
  getAllUsers,
  createUser,
  getBrokenFeature,
} from "../controllers/userController.js";

const router = express.Router();
// ... your existing routes
router.get("/broken", getBrokenFeature);
router.get("/", getAllUsers);
router.post("/", createUser);

export default router;
