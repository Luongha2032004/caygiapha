const mongoose = require('mongoose');
const { Schema } = require('mongoose');
const PCSchema = new Schema({
  pc_id: { type: String, required: true, unique: true },
  parent_id: { type: String, required: true },
  child_id: { type: String, required: true }
}, { timestamps: true });
module.exports = mongoose.model('ParentChild', PCSchema);
