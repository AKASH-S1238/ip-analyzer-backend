const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/testdb")
  .then(() => console.log("DB Connected"))
  .catch(err => console.log(err));

// Schema
const DataSchema = new mongoose.Schema({
  data: String
});

const DataModel = mongoose.model("Data", DataSchema);

// API to save data
app.post("/save", async (req, res) => {
  const newData = new DataModel({
    data: req.body.data
  });

  await newData.save();
  res.json({ message: "Data saved successfully" });
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
