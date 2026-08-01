import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { createDonor } from "../controllers/donor/createDonorController.js";
import { getAllDonors } from "../controllers/donor/getAllDonorsController.js";
import { getSingleDonor } from "../controllers/donor/getSingleDonorController.js";
import { updateDonor } from "../controllers/donor/updateDonorController.js";
import { deleteDonor } from "../controllers/donor/deleteDonorController.js";

const router = express.Router();

router.post("/", authMiddleware, createDonor);
router.get("/", authMiddleware, getAllDonors);
router.get("/:id", authMiddleware, getSingleDonor);
router.put("/:id", authMiddleware, updateDonor);
router.delete("/:id", authMiddleware, deleteDonor);

export default router;
