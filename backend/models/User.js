const mongoose = require('mongoose');
const { Schema } = mongoose;
const UserSchema = new Schema({
  user_id: { type: String, required: true, unique: true },
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  full_name: { type: String },
  hashed_password: { type: String, required: true },
  is_active: { type: Boolean, default: true },
  is_superuser: { type: Boolean, default: false }
}, { timestamps: true });
module.exports = mongoose.model('User', UserSchema);
