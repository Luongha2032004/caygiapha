// routes/families.js
const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Schema đơn giản cho Family (Gia đình)
const familySchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  createdAt: { type: Date, default: Date.now }
});

const Family = mongoose.model('Family', familySchema);

// 📍 [GET] /api/families  → Lấy danh sách tất cả gia đình
router.get('/', async (req, res) => {
  try {
    const families = await Family.find();
    res.json(families);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 📍 [POST] /api/families  → Thêm một gia đình mới
router.post('/', async (req, res) => {
  try {
    const { name, description } = req.body;
    const newFamily = new Family({ name, description });
    await newFamily.save();
    res.status(201).json(newFamily);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 📍 [GET] /api/families/:id  → Lấy chi tiết 1 gia đình
router.get('/:id', async (req, res) => {
  try {
    const family = await Family.findById(req.params.id);
    if (!family) return res.status(404).json({ message: 'Family not found' });
    res.json(family);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 📍 [DELETE] /api/families/:id  → Xóa 1 gia đình
router.delete('/:id', async (req, res) => {
  try {
    const result = await Family.findByIdAndDelete(req.params.id);
    if (!result) return res.status(404).json({ message: 'Family not found' });
    res.json({ message: 'Family deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

const { isValidObjectId } = mongoose;

router.get('/:id', async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id))
      return res.status(400).json({ message: 'Invalid family ID' });

    const family = await Family.findById(req.params.id);
    if (!family) return res.status(404).json({ message: 'Family not found' });
    res.json(family);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
