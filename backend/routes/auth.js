const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const verifyToken = require('../middleware/auth'); // ✅ Thêm dòng này

const router = express.Router();
const SECRET = process.env.JWT_SECRET || 'supersecret';

// 🧱 Đăng ký
router.post('/register', async (req, res) => {
  try {
    const { username, email, password, full_name } = req.body;
    if (!username || !email || !password)
      return res.status(400).json({ message: 'Thiếu thông tin bắt buộc' });

    const existing = await User.findOne({ $or: [{ username }, { email }] });
    if (existing)
      return res.status(400).json({ message: 'Tài khoản hoặc email đã tồn tại' });

    const hashed = await bcrypt.hash(password, 10);
    const newUser = new User({
      user_id: Date.now().toString(),
      username,
      email,
      full_name,
      hashed_password: hashed,
    });
    await newUser.save();

    res.status(201).json({ message: 'Đăng ký thành công', user: newUser });
  } catch (err) {
    console.error('Lỗi đăng ký:', err);
    res.status(500).json({ message: 'Lỗi server khi đăng ký' });
  }
});

// 🧱 Đăng nhập (có JWT)
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ message: 'Không tìm thấy tài khoản' });

    const valid = await bcrypt.compare(password, user.hashed_password);
    if (!valid) return res.status(401).json({ message: 'Sai mật khẩu' });

    const token = jwt.sign(
      { id: user._id, email: user.email, username: user.username },
      SECRET,
      { expiresIn: '1d' }
    );

    res.status(200).json({
      message: 'Đăng nhập thành công',
      token,
      user
    });
  } catch (err) {
    console.error('Lỗi đăng nhập:', err);
    res.status(500).json({ message: 'Lỗi server khi đăng nhập' });
  }
});

// 🧱 Lấy thông tin người dùng (đã bảo vệ bằng token)
router.get('/me', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user)
      return res.status(404).json({ message: 'Không tìm thấy người dùng' });

    res.status(200).json({ user });
  } catch (err) {
    console.error('Lỗi /me:', err);
    res.status(500).json({ message: 'Lỗi server khi lấy thông tin người dùng' });
  }
});

module.exports = router;
