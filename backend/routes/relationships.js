// routes/relationships.js
const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Schema cho Relationship (Mối quan hệ)
const relationshipSchema = new mongoose.Schema({
  person1_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Person', required: true },
  person2_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Person', required: true },
  relationship_type: { 
    type: String, 
    enum: ['parent', 'child', 'spouse', 'sibling', 'other'], 
    required: true 
  },
  notes: String,
  createdAt: { type: Date, default: Date.now }
});

const Relationship = mongoose.model('Relationship', relationshipSchema);

// 📍 [GET] /api/relationships  → Lấy tất cả mối quan hệ
router.get('/', async (req, res) => {
  try {
    const relationships = await Relationship.find()
      .populate('person1_id')
      .populate('person2_id');
    res.json(relationships);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 📍 [POST] /api/relationships  → Tạo mối quan hệ mới
router.post('/', async (req, res) => {
  try {
    const newRel = new Relationship(req.body);
    await newRel.save();
    res.status(201).json(newRel);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 📍 [DELETE] /api/relationships/:id  → Xóa mối quan hệ
router.delete('/:id', async (req, res) => {
  try {
    const result = await Relationship.findByIdAndDelete(req.params.id);
    if (!result) return res.status(404).json({ message: 'Relationship not found' });
    res.json({ message: 'Relationship deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
