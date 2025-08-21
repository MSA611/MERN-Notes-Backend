import express from "express";

import {
  createNotes,
  deleteNotes,
  getAllNotes,
  updateNote,
  getSpecificNote,
} from "../Controller/Controller.js";

const router = express.Router();

router.get("/", getAllNotes);
router.get("/:id", getSpecificNote);
router.post("/", createNotes);
router.put("/:id", updateNote);
router.delete("/:id", deleteNotes);

export default router;
