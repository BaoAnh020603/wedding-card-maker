const User = require('../models/User');

// Lấy thông tin premium
exports.getPremiumStatus = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    
    res.json({
      isPremium: user.isPremiumActive ? user.isPremiumActive() : false,
      subscription: user.subscription,
      premiumExpiry: user.premiumExpiry
    });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Nâng cấp lên Premium (demo)
exports.upgradeToPremium = async (req, res) => {
  try {
    const { plan } = req.body;
    
    if (!['monthly', 'yearly'].includes(plan)) {
      return res.status(400).json({ message: 'Gói không hợp lệ' });
    }

    const user = await User.findById(req.userId);
    
    const now = new Date();
    const expiry = new Date();
    
    if (plan === 'monthly') {
      expiry.setMonth(expiry.getMonth() + 1);
    } else {
      expiry.setFullYear(expiry.getFullYear() + 1);
    }

    user.isPremium = true;
    user.premiumExpiry = expiry;
    user.subscription = {
      plan: plan,
      startDate: now,
      endDate: expiry,
      autoRenew: false
    };

    await user.save();

    res.json({
      message: 'Nâng cấp thành công',
      subscription: user.subscription
    });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Hủy Premium
exports.cancelPremium = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    
    if (user.subscription) {
      user.subscription.autoRenew = false;
      await user.save();
    }

    res.json({
      message: 'Đã hủy gia hạn tự động',
      subscription: user.subscription
    });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};