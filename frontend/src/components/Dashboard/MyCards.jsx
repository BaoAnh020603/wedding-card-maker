import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { cardAPI } from '../../services/api';
import { Edit, Trash2, Download, Plus, Mail } from 'lucide-react';
import ShareEmail from '../ShareEmail/ShareEmail';
import './Dashboard.css';

const MyCards = () => {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [shareCardId, setShareCardId] = useState(null);
  const handleShare = (cardId) => {
    setShareCardId(cardId);
  };
  useEffect(() => {
    fetchCards();
  }, []);

  const fetchCards = async () => {
    try {
      setLoading(true);
      const response = await cardAPI.getAll();
      setCards(response.data.cards);
    } catch (err) {
      setError('Không thể tải danh sách thiệp');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (cardId) => {
    navigate(`/editor/card/${cardId}`);
  };

  const handleDelete = async (cardId) => {
    if (!window.confirm('Bạn có chắc muốn xóa thiệp này?')) return;

    try {
      await cardAPI.delete(cardId);
      setCards(cards.filter(card => card._id !== cardId));
    } catch (err) {
      alert('Không thể xóa thiệp');
      console.error(err);
    }
  };

  const handleCreateNew = () => {
    navigate('/templates');
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="container">
          <h1>Thiệp Của Tôi</h1>
          <button className="btn btn-primary" onClick={handleCreateNew}>
            <Plus size={20} />
            Tạo thiệp mới
          </button>
        </div>
      </div>

      <div className="container">
        {error && <div className="error">{error}</div>}

        {cards.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h2>Chưa có thiệp nào</h2>
            <p>Bắt đầu tạo thiệp cưới đầu tiên của bạn</p>
            <button className="btn btn-primary" onClick={handleCreateNew}>
              <Plus size={20} />
              Tạo thiệp mới
            </button>
          </div>
        ) : (
          <div className="cards-grid">
            {cards.map((card) => (
              <div key={card._id} className="card-item">
                <div className="card-preview">
                  {card.previewImage ? (
                    <img src={card.previewImage} alt={card.title} />
                  ) : (
                    <div 
                      className="card-preview-placeholder"
                      style={{ backgroundColor: card.customData?.backgroundColor }}
                    >
                      <span>Xem trước</span>
                    </div>
                  )}
                </div>

                <div className="card-info">
                  <h3>{card.title}</h3>
                  <p className="card-date">
                    Cập nhật: {new Date(card.updatedAt).toLocaleDateString('vi-VN')}
                  </p>
                </div>
                <div className="card-actions">
                  <button
                    className="btn btn-outline"
                    onClick={() => handleEdit(card._id)}
                    title="Chỉnh sửa"
                  >
                    <Edit size={18} />
                    <button
                    className="btn btn-outline"
                    onClick={() => handleShare(card._id)}
                    title="Chia sẻ"
                  >
                    <Mail size={18} />
                  </button>
                  </button>
                  <button
                    className="btn btn-outline btn-danger"
                    onClick={() => handleDelete(card._id)}
                    title="Xóa"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
            {shareCardId && (
            <ShareEmail
            cardId={shareCardId}
            onClose={() => setShareCardId(null)}
          />
          )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyCards;