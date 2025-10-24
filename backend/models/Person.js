const mongoose = require('mongoose');
const { Schema } = require('mongoose');
const PersonSchema = new Schema({
  person_id: { type: String, required: true, unique: true },
  family_id: { type: String, required: true },
  first_name: String,
  last_name: String,
  gender: String,
  birth_date: String,
  death_date: String,
  notes: String
}, { timestamps: true });
module.exports = mongoose.model('Person', PersonSchema);
