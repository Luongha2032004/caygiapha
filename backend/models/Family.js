const mongoose = require('mongoose');
const { Schema } = require('mongoose');
const FamilySchema = new Schema({
  family_id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  description: String,
  owner_id: String
}, { timestamps: true });
module.exports = mongoose.model('Family', FamilySchema);
