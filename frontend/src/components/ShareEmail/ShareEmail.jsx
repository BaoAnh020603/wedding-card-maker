import React, { useState } from 'react';
import { Mail, Plus, X, Send } from 'lucide-react';
import axios from 'axios';
import './ShareEmail.css';

const ShareEmail = ({ cardId, onClose }) => {
  const [recipients, setRecipients] = useState(['']);
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const addRecipient = () => {
    setRecipients([...recipients, '']);
  };

  const removeRecipient = (index) => {
    setRecipients(recipients.filter((_, i) => i !== index));
  };

  const updateRecipient = (index, value) => {
    const newRecipients = [...recipients];
    newRecipients[index] = value;
    setRecipients(newRecipients);
  };

  const validateEmails = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const validEmails = recipients.filter(email => 
      email.trim() && emailRegex.test(email.trim())
    );
    return validEmails;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    const validEmails = validateEmails();
    
    if (validEmails.length === 0) {
      setError('Vui lòng nhập ít nhất một email hợp lệ');
      return;
    }

    setSending(true);

    try {
      const token = localStorage.getItem('token');
      await axios.post(
        `${process.env.REACT_APP_API_URL}/email/share/${cardId}`,
        {
          recipients: validEmails,
          message: message.trim()
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Không thể gửi email');
    } finally {
      setSending(false);
    }
  };

  if (success) {
    return (
      <div className="share-email-overlay" onClick={onClose}>
        <div className="share-email-modal success-modal" onClick={e => e.stopPropagation()}>
          <div className="success-icon">✓</div>
          <h2>Gửi thành công!</h2>
          <p>Thiệp cưới đã được gửi đến {validateEmails().length} người nhận</p>
        </div>
      </div>
    );
  }

  return (
    <div className="share-email-overlay" onClick={onClose}>
      <div className="share-email-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>
            <Mail size={24} />
            Chia sẻ thiệp qua Email
          </h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        {error && <div className="error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-section">
            <label>Người nhận</label>
            {recipients.map((email, index) => (
              <div key={index} className="recipient-input">
                <input
                  type="email"
                  className="input"
                  placeholder="email@example.com"
                  value={email}
                  onChange={(e) => updateRecipient(index, e.target.value)}
                />
                {recipients.length > 1 && (
                  <button
                    type="button"
                    className="btn-icon btn-danger"
                    onClick={() => removeRecipient(index)}
                  >
                    <X size={20} />
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={addRecipient}
            >
              <Plus size={16} />
              Thêm người nhận
            </button>
          </div>

          <div className="form-section">
            <label>Lời nhắn (tùy chọn)</label>
            <textarea
              className="input"
              rows={4}
              placeholder="Thêm lời nhắn cá nhân..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={500}
            />
            <div className="char-count">{message.length}/500</div>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={sending}
            >
              Hủy
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={sending}
            >
              {sending ? (
                <>
                  <div className="spinner-small"></div>
                  Đang gửi...
                </>
              ) : (
                <>
                  <Send size={20} />
                  Gửi Email
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ShareEmail;