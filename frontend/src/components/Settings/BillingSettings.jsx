import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Calendar, DollarSign, ExternalLink, Download } from 'lucide-react';
import { paymentService } from '../../services/paymentService';
import { usePremium } from '../../context/PremiumContext';
import './Settings.css';

const BillingSettings = () => {
  const navigate = useNavigate();
  const { isPremium, subscription, premiumExpiry } = usePremium();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [redirecting, setRedirecting] = useState(false);

  useEffect(() => {
    if (isPremium) {
      loadPaymentHistory();
    } else {
      setLoading(false);
    }
  }, [isPremium]);

  const loadPaymentHistory = async () => {
    try {
      const data = await paymentService.getPaymentHistory();
      setPayments(data.payments);
    } catch (error) {
      console.error('Load payment history error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleManageSubscription = async () => {
    try {
      setRedirecting(true);
      const { url } = await paymentService.createPortalSession();
      window.location.href = url;
    } catch (error) {
      alert('Không thể mở trang quản lý. Vui lòng thử lại.');
      setRedirecting(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusBadge = (status) => {
    const badges = {
      succeeded: { label: 'Thành công', className: 'status-success' },
      pending: { label: 'Đang xử lý', className: 'status-pending' },
      failed: { label: 'Thất bại', className: 'status-failed' },
      canceled: { label: 'Đã hủy', className: 'status-canceled' },
      refunded: { label: 'Hoàn tiền', className: 'status-refunded' }
    };
    return badges[status] || { label: status, className: '' };
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!isPremium) {
    return (
      <div className="billing-container">
        <div className="billing-header">
          <h1>Thanh toán & Đăng ký</h1>
          <p>Quản lý gói đăng ký và lịch sử thanh toán</p>
        </div>

        <div className="no-subscription">
          <CreditCard size={64} color="#ccc" />
          <h2>Chưa có gói Premium</h2>
          <p>Nâng cấp lên Premium để mở khóa tất cả tính năng</p>
          <button
            className="btn btn-primary btn-large"
            onClick={() => navigate('/premium')}
          >
            Nâng cấp ngay
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="billing-container">
      <div className="billing-header">
        <h1>Thanh toán & Đăng ký</h1>
        <p>Quản lý gói đăng ký và lịch sử thanh toán</p>
      </div>

      {/* Current Subscription */}
      <div className="subscription-card">
        <div className="subscription-header">
          <h2>Gói đăng ký hiện tại</h2>
          <span className="premium-badge-large">Premium</span>
        </div>

        <div className="subscription-details">
          <div className="detail-item">
            <div className="detail-icon">
              <DollarSign size={24} />
            </div>
            <div className="detail-content">
              <span className="detail-label">Gói</span>
              <span className="detail-value">
                {subscription?.plan === 'monthly' ? 'Gói tháng' : 'Gói năm'}
              </span>
            </div>
          </div>

          <div className="detail-item">
            <div className="detail-icon">
              <Calendar size={24} />
            </div>
            <div className="detail-content">
              <span className="detail-label">Ngày hết hạn</span>
              <span className="detail-value">
                {premiumExpiry ? formatDate(premiumExpiry) : 'Không giới hạn'}
              </span>
            </div>
          </div>
        </div>

        <button
          className="btn btn-outline btn-large"
          onClick={handleManageSubscription}
          disabled={redirecting}
        >
          {redirecting ? (
            <>
              <div className="spinner-small"></div>
              Đang chuyển hướng...
            </>
          ) : (
            <>
              <ExternalLink size={20} />
              Quản lý đăng ký
            </>
          )}
        </button>

        <p className="manage-note">
          Bạn có thể cập nhật phương thức thanh toán, hủy đăng ký hoặc tải hóa đơn
        </p>
      </div>

      {/* Payment History */}
      <div className="payment-history">
        <h2>Lịch sử thanh toán</h2>

        {payments.length === 0 ? (
          <div className="no-payments">
            <p>Chưa có giao dịch nào</p>
          </div>
        ) : (
          <div className="payments-table">
            <table>
              <thead>
                <tr>
                  <th>Ngày</th>
                  <th>Gói</th>
                  <th>Số tiền</th>
                  <th>Trạng thái</th>
                  <th>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment) => {
                  const status = getStatusBadge(payment.status);
                  return (
                    <tr key={payment._id}>
                      <td>{formatDate(payment.createdAt)}</td>
                      <td>
                        {payment.plan === 'monthly' ? 'Gói tháng' : 'Gói năm'}
                      </td>
                      <td>
                        ${payment.amount} {payment.currency.toUpperCase()}
                      </td>
                      <td>
                        <span className={`status-badge ${status.className}`}>
                          {status.label}
                        </span>
                      </td>
                      <td>
                        {payment.status === 'succeeded' && (
                          <button className="btn-icon" title="Tải hóa đơn">
                            <Download size={16} />
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default BillingSettings;