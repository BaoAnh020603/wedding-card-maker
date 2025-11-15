import React from 'react';
import { useNavigate } from 'react-router-dom';
import { XCircle, ArrowLeft, RotateCw } from 'lucide-react';
import './Payment.css';

const PaymentCancel = () => {
  const navigate = useNavigate();

  return (
    <div className="payment-result-container">
      <div className="payment-result-card cancel">
        <div className="cancel-icon-large">
          <XCircle size={80} />
        </div>
        
        <h1>Thanh Toán Đã Hủy</h1>
        
        <p className="cancel-message">
          Bạn đã hủy quá trình thanh toán. Không có khoản tiền nào được trừ từ tài khoản của bạn.
        </p>

        <div className="cancel-reasons">
          <h3>Cần hỗ trợ?</h3>
          <ul>
            <li>📧 Email: support@weddingcards.com</li>
            <li>💬 Chat: Góc dưới bên phải</li>
            <li>📞 Hotline: 1900-xxxx</li>
          </ul>
        </div>

        <div className="action-buttons">
          <button
            className="btn btn-outline"
            onClick={() => navigate('/')}
          >
            <ArrowLeft size={20} />
            Về trang chủ
          </button>
          
          <button
            className="btn btn-primary"
            onClick={() => navigate('/premium')}
          >
            <RotateCw size={20} />
            Thử lại
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentCancel;