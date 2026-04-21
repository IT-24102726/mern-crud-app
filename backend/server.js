import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import dns from "dns";

console.log("SERVER FILE LOADED");

dns.setServers(["1.1.1.1", "8.8.8.8"]);

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// =====================
// MODEL
// =====================
const personSchema = new mongoose.Schema({
  name: String,
  age: Number,
  email: String
});

const Person = mongoose.model("Person", personSchema);

// =====================
// MONGO CONNECTION
// =====================
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("ERROR:", err));

// =====================
// TEST ROUTE
// =====================
app.get("/test", (req, res) => {
  res.send("TEST WORKING");
});

// =====================
// CRUD ROUTES
// =====================

// GET (READ)
app.get("/api/person", async (req, res) => {
  const data = await Person.find();
  res.json(data);
});

// POST (CREATE)
app.post("/api/person", async (req, res) => {
  const newPerson = new Person(req.body);
  const saved = await newPerson.save();
  res.json(saved);
});

// DELETE
app.delete("/api/person/:id", async (req, res) => {
  await Person.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// =====================
// SERVER
// =====================
const PORT = 5050;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});