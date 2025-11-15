import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { templateAPI } from '../../services/api';
import TemplateCard from './TemplateCard';
import { Search, Filter } from 'lucide-react';
import './Templates.css';

const categories = [
  { value: '', label: 'Tất cả' },
  { value: 'classic', label: 'Cổ điển' },
  { value: 'modern', label: 'Hiện đại' },
  { value: 'romantic', label: 'Lãng mạn' },
  { value: 'elegant', label: 'Thanh lịch' },
  { value: 'floral', label: 'Hoa văn' },
];

const TemplateList = () => {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    fetchTemplates();
  }, [selectedCategory]);

  const fetchTemplates = async () => {
    try {
      setLoading(true);
      const response = await templateAPI.getAll(selectedCategory);
      setTemplates(response.data.templates);
    } catch (err) {
      setError('Không thể tải templates');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectTemplate = (template) => {
    navigate(`/editor/${template._id}`);
  };

  const filteredTemplates = templates.filter((template) =>
    template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    template.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="templates-container">
      <div className="templates-header">
        <div className="container">
          <h1>Chọn Mẫu Thiệp Cưới</h1>
          <p>Khám phá các mẫu thiệp đẹp và bắt đầu tùy chỉnh theo ý bạn</p>
        </div>
      </div>

      <div className="container">
        <div className="templates-filters">
          <div className="search-box">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Tìm kiếm mẫu thiệp..."
              className="input search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="category-filters">
            <Filter size={20} />
            <span>Danh mục:</span>
            {categories.map((cat) => (
              <button
                key={cat.value}
                className={`filter-btn ${selectedCategory === cat.value ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.value)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : error ? (
          <div className="error">{error}</div>
        ) : (
          <>
            <div className="templates-grid">
              {filteredTemplates.map((template) => (
                <TemplateCard
                  key={template._id}
                  template={template}
                  onSelect={handleSelectTemplate}
                />
              ))}
            </div>

            {filteredTemplates.length === 0 && (
              <div className="no-results">
                <p>Không tìm thấy mẫu thiệp phù hợp</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default TemplateList;