const Template = require('../models/Template');
const User = require('../models/User');

// Lấy tất cả templates
exports.getAllTemplates = async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category ? { category } : {};
    
    const templates = await Template.find(filter).sort({ createdAt: -1 });
    res.json({ templates });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Lấy template theo ID
exports.getTemplateById = async (req, res) => {
  try {
    const template = await Template.findById(req.params.id);
    
    if (!template) {
      return res.status(404).json({ message: 'Không tìm thấy template' });
    }

    // Nếu template là premium, kiểm tra user có quyền không
    if (template.isPremium && req.userId) {
      const user = await User.findById(req.userId);
      if (user && !user.isPremiumActive()) {
        return res.status(403).json({ 
          message: 'Template này yêu cầu tài khoản Premium',
          isPremium: template.isPremium
        });
      }
    }
    
    res.json({ template });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Tạo template mới (admin)
exports.createTemplate = async (req, res) => {
  try {
    const template = new Template(req.body);
    await template.save();
    
    res.status(201).json({
      message: 'Tạo template thành công',
      template
    });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};