import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';
import './Payment.css';

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          navigate('/templates');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div className="payment-result-container">
      <div className="payment-result-card success">
        <div className="success-icon-large">
          <CheckCircle size={80} />
        </div>
        
        <h1>Thanh Toán Thành Công!</h1>
        
        <p className="success-message">
          Chúc mừng! Bạn đã nâng cấp lên tài khoản Premium thành công.
        </p>

        <div className="success-features">
          <h3>Bạn đã mở khóa:</h3>
          <ul>
            <li>✨ Tất cả mẫu thiệp Premium</li>
            <li>🎨 Sticker và Icon độc quyền</li>
            <li>📄 Export PDF không giới hạn</li>
            <li>☁️ Lưu trữ đám mây 10GB</li>
            <li>🎯 Hỗ trợ ưu tiên</li>
          </ul>
        </div>

        <div className="redirect-info">
          <p>Đang chuyển hướng trong {countdown} giây...</p>
        </div>

        <div className="action-buttons">
          <button
            className="btn btn-primary btn-large"
            onClick={() => navigate('/templates')}
          >
            Khám phá ngay
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;