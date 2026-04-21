import mongoose from "mongoose";

const personSchema = new mongoose.Schema({
  name: String,
  age: Number,
  email: String
});

export default mongoose.model("Person", personSchema);