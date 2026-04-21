import express from "express";
import Person from "../models/Person.js";

const router = express.Router();

// ✅ CREATE
router.post("/", async (req, res) => {
  const newPerson = new Person(req.body);
  const saved = await newPerson.save();
  res.json(saved);
});

// ✅ READ (THIS WAS MISSING ❗)
router.get("/", async (req, res) => {
  const data = await Person.find();
  res.json(data);
});

// ✅ DELETE
router.delete("/:id", async (req, res) => {
  await Person.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;