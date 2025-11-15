import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Lock, Plus } from 'lucide-react';
import PremiumBadge from '../Premium/PremiumBadge';
import './Editor.css';

const categories = [
  { value: '', label: 'Tất cả' },
  { value: 'hearts', label: '❤️ Trái tim' },
  { value: 'flowers', label: '🌸 Hoa' },
  { value: 'rings', label: '💍 Nhẫn' },
  { value: 'decorations', label: '✨ Trang trí' },
  { value: 'frames', label: '🖼️ Khung' },
  { value: 'icons', label: '🎉 Biểu tượng' }
];

const StickerPicker = ({ onAddSticker, isPremium }) => {
  const [stickers, setStickers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchStickers();
  }, [selectedCategory]);

  const fetchStickers = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/stickers`,
        {
          params: { category: selectedCategory }
        }
      );
      setStickers(response.data.stickers);
    } catch (error) {
      console.error('Error fetching stickers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddSticker = (sticker) => {
    if (sticker.isPremium && !isPremium) {
      alert('Sticker này yêu cầu tài khoản Premium');
      return;
    }

    const newSticker = {
      id: `sticker-${Date.now()}`,
      stickerId: sticker._id,
      stickerUrl: sticker.imageUrl,
      x: 150,
      y: 200,
      width: sticker.width,
      height: sticker.height,
      rotation: 0,
      opacity: 1
    };

    onAddSticker(newSticker);
  };

  const filteredStickers = stickers.filter(sticker =>
    sticker.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sticker.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="sticker-picker-panel">
      <h3>Sticker & Icon</h3>

      <div className="search-box">
        <Search size={18} className="search-icon" />
        <input
          type="text"
          className="input search-input"
          placeholder="Tìm sticker..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="category-tabs">
        {categories.map(cat => (
          <button
            key={cat.value}
            className={`category-tab ${selectedCategory === cat.value ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat.value)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading-small">
          <div className="spinner-small"></div>
        </div>
      ) : (
        <div className="stickers-grid">
          {filteredStickers.map(sticker => (
            <div
              key={sticker._id}
              className={`sticker-item ${sticker.isPremium && !isPremium ? 'locked' : ''}`}
              onClick={() => handleAddSticker(sticker)}
              title={sticker.name}
            >
              <img src={sticker.imageUrl} alt={sticker.name} />
              {sticker.isPremium && (
                <div className="sticker-premium-badge">
                  {isPremium ? (
                    <PremiumBadge size="small" />
                  ) : (
                    <Lock size={16} />
                  )}
                </div>
              )}
              <div className="add-sticker-overlay">
                <Plus size={24} />
              </div>
            </div>
          ))}
        </div>
      )}

      {filteredStickers.length === 0 && !loading && (
        <div className="no-results">
          <p>Không tìm thấy sticker</p>
        </div>
      )}
    </div>
  );
};

export default StickerPicker;