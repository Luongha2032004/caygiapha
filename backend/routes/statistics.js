const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    // Trả về dữ liệu giả (bạn có thể thay bằng đếm MongoDB thực)
    res.status(200).json({
      totalUsers: 5,
      totalFamilies: 2,
      totalPersons: 8,
    });
  } catch (error) {
    console.error('Lỗi /api/statistics:', error);
    res.status(500).json({ message: 'Lỗi server khi lấy thống kê' });
  }
});

module.exports = router;
