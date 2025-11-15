import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  History, Clock, RotateCcw, X, 
  FileText, Image, Sticker, Palette, 
  Save, Download, Share2 
} from 'lucide-react';
import './History.css';

const actionIcons = {
  created: FileText,
  updated_text: FileText,
  updated_image: Image,
  added_sticker: Sticker,
  removed_sticker: Sticker,
  changed_background: Palette,
  saved: Save,
  downloaded: Download,
  shared: Share2,
  restored: RotateCcw
};

const actionLabels = {
  created: 'Tạo thiệp',
  updated_text: 'Cập nhật văn bản',
  updated_image: 'Cập nhật hình ảnh',
  added_sticker: 'Thêm sticker',
  removed_sticker: 'Xóa sticker',
  changed_background: 'Đổi màu nền',
  saved: 'Lưu thiệp',
  downloaded: 'Tải xuống',
  shared: 'Chia sẻ',
  restored: 'Khôi phục'
};

const HistoryPanel = ({ cardId, onClose, onRestore }) => {
  const [histories, setHistories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [restoring, setRestoring] = useState(false);

  useEffect(() => {
    if (cardId) {
      fetchHistory();
    }
  }, [cardId]);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/history/card/${cardId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
          params: { limit: 50 }
        }
      );
      setHistories(response.data.histories);
    } catch (error) {
      console.error('Error fetching history:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRestore = async (historyId) => {
    if (!window.confirm('Bạn có chắc muốn khôi phục về phiên bản này?')) {
      return;
    }

    try {
      setRestoring(true);
      const token = localStorage.getItem('token');
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/history/restore/${historyId}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      alert('Khôi phục thành công!');
      onRestore(response.data.card);
      onClose();
    } catch (error) {
      alert(error.response?.data?.message || 'Không thể khôi phục');
    } finally {
      setRestoring(false);
    }
  };

  const formatTime = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diff = now - time;

    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Vừa xong';
    if (minutes < 60) return `${minutes} phút trước`;
    if (hours < 24) return `${hours} giờ trước`;
    if (days < 7) return `${days} ngày trước`;
    
    return time.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="history-overlay" onClick={onClose}>
      <div className="history-panel" onClick={e => e.stopPropagation()}>
        <div className="history-header">
          <h2>
            <History size={24} />
            Lịch Sử Chỉnh Sửa
          </h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="history-content">
          {loading ? (
            <div className="loading-small">
              <div className="spinner-small"></div>
              <p>Đang tải lịch sử...</p>
            </div>
          ) : histories.length === 0 ? (
            <div className="empty-history">
              <History size={48} />
              <p>Chưa có lịch sử chỉnh sửa</p>
            </div>
          ) : (
            <div className="history-timeline">
              {histories.map((history, index) => {
                const Icon = actionIcons[history.action] || FileText;
                const isFirst = index === 0;
                
                return (
                  <div key={history._id} className={`history-item ${isFirst ? 'current' : ''}`}>
                    <div className="history-icon">
                      <Icon size={20} />
                    </div>
                    
                    <div className="history-details">
                      <div className="history-action">
                        {actionLabels[history.action] || history.action}
                        {isFirst && <span className="current-badge">Hiện tại</span>}
                      </div>
                      <div className="history-description">{history.description}</div>
                      <div className="history-time">
                        <Clock size={14} />
                        {formatTime(history.timestamp)}
                      </div>
                    </div>

                    {!isFirst && history.snapshot && (
                      <button
                        className="restore-btn"
                        onClick={() => handleRestore(history._id)}
                        disabled={restoring}
                        title="Khôi phục về phiên bản này"
                      >
                        <RotateCcw size={18} />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="history-footer">
          <p className="history-note">
            💡 Lịch sử được lưu trong 90 ngày
          </p>
        </div>
      </div>
    </div>
  );
};

export default HistoryPanel;