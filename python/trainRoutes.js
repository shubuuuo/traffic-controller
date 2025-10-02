const express = require("express");
const Train = require("../models/Train");

const router = express.Router();

// ➤ Add a new train
router.post("/add", async (req, res) => {
  try {
    const train = new Train(req.body);
    await train.save();
    res.json({ message: "✅ Train added successfully", train });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ➤ Get all trains
router.get("/", async (req, res) => {
  try {
    const trains = await Train.find();
    res.json(trains);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ➤ Update train status
router.put("/:id", async (req, res) => {
  try {
    const train = await Train.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: "✅ Train updated", train });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ➤ Delete train
router.delete("/:id", async (req, res) => {
  try {
    await Train.findByIdAndDelete(req.params.id);
    res.json({ message: "🗑 Train deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;