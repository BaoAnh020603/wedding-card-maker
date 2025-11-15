import React, { useState } from 'react';
import { Crown, Check, X, Sparkles, CreditCard } from 'lucide-react';
import { paymentService } from '../../services/paymentService';
import './Premium.css';

const PremiumModal = ({ onClose, onUpgrade }) => {
  const [selectedPlan, setSelectedPlan] = useState('yearly');
  const [processing, setProcessing] = useState(false);

  const plans = [
    {
      id: 'monthly',
      name: 'Gói Tháng',
      price: '$9.99',
      priceVND: '229,000đ',
      period: 'tháng',
      features: [
        'Mở khóa tất cả mẫu Premium',
        'Không giới hạn thiệp',
        'Tải xuống chất lượng cao',
        'Export PDF không giới hạn',
        'Ưu tiên hỗ trợ'
      ]
    },
    {
      id: 'yearly',
      name: 'Gói Năm',
      price: '$99.99',
      priceVND: '2,290,000đ',
      period: 'năm',
      originalPrice: '$119.88',
      originalPriceVND: '2,748,000đ',
      discount: 'Tiết kiệm 17%',
      popular: true,
      features: [
        'Tất cả tính năng gói tháng',
        'Tiết kiệm $19.89/năm',
        'Sticker & Icon độc quyền',
        'Lưu trữ đám mây 10GB',
        'Hỗ trợ VIP 24/7'
      ]
    }
  ];

  const handleUpgrade = async () => {
    try {
      setProcessing(true);
      
      // Tạo Stripe Checkout Session
      const { url } = await paymentService.createCheckoutSession(selectedPlan);
      
      // Redirect đến Stripe Checkout
      window.location.href = url;
    } catch (error) {
      console.error('Upgrade error:', error);
      alert(error.message || 'Không thể nâng cấp. Vui lòng thử lại.');
      setProcessing(false);
    }
  };

  return (
    <div className="premium-overlay" onClick={onClose}>
      <div className="premium-modal" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          <X size={24} />
        </button>

        <div className="premium-header">
          <div className="premium-icon">
            <Crown size={48} />
          </div>
          <h1>Nâng Cấp Lên Premium</h1>
          <p>Mở khóa toàn bộ tính năng và mẫu thiệp đẹp nhất</p>
        </div>

        <div className="plans-container">
          {plans.map(plan => (
            <div
              key={plan.id}
              className={`plan-card ${selectedPlan === plan.id ? 'selected' : ''} ${plan.popular ? 'popular' : ''}`}
              onClick={() => setSelectedPlan(plan.id)}
            >
              {plan.popular && (
                <div className="popular-badge">
                  <Sparkles size={14} />
                  Phổ biến nhất
                </div>
              )}
              
              <h3>{plan.name}</h3>
              
              <div className="plan-price">
                {plan.originalPrice && (
                  <>
                    <span className="original-price">{plan.originalPrice}</span>
                    <span className="original-price-vnd">{plan.originalPriceVND}</span>
                  </>
                )}
                <div className="current-price">
                  <span className="price">{plan.price}</span>
                  <span className="price-vnd">({plan.priceVND})</span>
                  <span className="period">/{plan.period}</span>
                </div>
                {plan.discount && (
                  <div className="discount-badge">{plan.discount}</div>
                )}
              </div>

              <ul className="plan-features">
                {plan.features.map((feature, index) => (
                  <li key={index}>
                    <Check size={18} />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="radio-indicator">
                {selectedPlan === plan.id && <div className="radio-dot"></div>}
              </div>
            </div>
          ))}
        </div>

        <button
          className="btn btn-primary btn-large btn-full"
          onClick={handleUpgrade}
          disabled={processing}
        >
          {processing ? (
            <>
              <div className="spinner-small"></div>
              Đang chuyển hướng...
            </>
          ) : (
            <>
              <CreditCard size={24} />
              Thanh toán với Stripe - {plans.find(p => p.id === selectedPlan)?.price}
            </>
          )}
        </button>

        <div className="payment-methods">
          <p>Thanh toán an toàn với:</p>
          <div className="payment-icons">
            <span>💳 Visa</span>
            <span>💳 Mastercard</span>
            <span>💳 Amex</span>
            <span>🔒 Stripe</span>
          </div>
        </div>

        <p className="terms">
          Bằng cách nâng cấp, bạn đồng ý với{' '}
          <a href="/terms">Điều khoản dịch vụ</a> và{' '}
          <a href="/privacy">Chính sách bảo mật</a>
        </p>
      </div>
    </div>
  );
};

export default PremiumModal;