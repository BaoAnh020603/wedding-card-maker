const express = require('express');
const router = express.Router();
const templateController = require('../controllers/templateController');

// Lấy tất cả templates
router.get('/', templateController.getAllTemplates);

// Lấy template theo ID
router.get('/:id', templateController.getTemplateById);

// Tạo template mới (có thể thêm middleware admin sau)
router.post('/', templateController.createTemplate);

module.exports = router;