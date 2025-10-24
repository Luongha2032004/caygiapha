// routes/persons.js
const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Schema cho Person (Thành viên)
const personSchema = new mongoose.Schema({
  first_name: { type: String, required: true },
  last_name: String,
  gender: { type: String, enum: ['male', 'female', 'other'] },
  birth_date: Date,
  death_date: Date,
  family_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Family' },
  notes: String,
  createdAt: { type: Date, default: Date.now }
});

const Person = mongoose.model('Person', personSchema);

// 📍 [GET] /api/persons  → Lấy danh sách thành viên
router.get('/', async (req, res) => {
  try {
    const persons = await Person.find().populate('family_id');
    res.json(persons);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 📍 [POST] /api/persons  → Thêm thành viên mới
router.post('/', async (req, res) => {
  try {
    const newPerson = new Person(req.body);
    await newPerson.save();
    res.status(201).json(newPerson);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 📍 [GET] /api/persons/:id  → Xem chi tiết thành viên
router.get('/:id', async (req, res) => {
  try {
    const person = await Person.findById(req.params.id).populate('family_id');
    if (!person) return res.status(404).json({ message: 'Person not found' });
    res.json(person);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 📍 [DELETE] /api/persons/:id  → Xóa thành viên
router.delete('/:id', async (req, res) => {
  try {
    const result = await Person.findByIdAndDelete(req.params.id);
    if (!result) return res.status(404).json({ message: 'Person not found' });
    res.json({ message: 'Person deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// 📍 [GET] /api/persons/tree/:familyId → Lấy cây phả hệ theo gia đình
router.get('/tree/:familyId', async (req, res) => {
  try {
    const persons = await Person.find({ family_id: req.params.familyId }).populate('family_id');

    if (!persons || persons.length === 0)
      return res.status(404).json({ message: 'No persons found in this family' });

    // Có thể thêm logic xử lý để tạo cây phả hệ ở đây
    res.json(persons);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


module.exports = router;
