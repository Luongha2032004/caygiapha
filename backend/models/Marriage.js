const mongoose = require('mongoose');
const { Schema } = require('mongoose');
const MarriageSchema = new Schema({
  marriage_id: { type: String, required: true, unique: true },
  spouse_id_1: { type: String, required: true },
  spouse_id_2: { type: String, required: true },
  start_date: String,
  end_date: String,
  status: { type: String, default: 'Đang sống chung' }
}, { timestamps: true });
module.exports = mongoose.model('Marriage', MarriageSchema);
