import React from 'react';
import { Eye, Crown } from 'lucide-react';
import './Templates.css';
import PremiumBadge from '../Premium/PremiumBadge';

const TemplateCard = ({ template, onSelect, userIsPremium }) => {
  const handleSelect = () => {
    if (template.isPremium && !userIsPremium) {
      // Hiển thị modal nâng cấp premium
      alert('Template này yêu cầu tài khoản Premium');
      return;
    }
    onSelect(template);
  };
  return (
    <div className="template-card">
      {template.isPremium && (
        <div className="premium-badge-corner">
          <PremiumBadge size="small" />
        </div>
      )}
       <div className="template-preview">
        <img src={template.thumbnail} alt={template.name} loading="lazy" />
        <div className="template-overlay">
          <button className="btn btn-primary" onClick={handleSelect}>
            <Eye size={20} />
            {template.isPremium && !userIsPremium ? 'Nâng cấp để sử dụng' : 'Xem & Chỉnh sửa'}
          </button>
        </div>
      </div>
      <div className="template-info">
        <h3>{template.name}</h3>
        <p>{template.description}</p>
        <div className="template-meta">
          <span className={`category-tag ${template.category}`}>
            {getCategoryLabel(template.category)}
          </span>
          <span className="template-type">
            {template.layout?.type === 'vertical' ? 'Dọc' : 'Ngang'}
          </span>
        </div>
      </div>
    </div>
  );
};

const getCategoryLabel = (category) => {
  const labels = {
    classic: 'Cổ điển',
    modern: 'Hiện đại',
    romantic: 'Lãng mạn',
    elegant: 'Thanh lịch',
    floral: 'Hoa văn',
  };
  return labels[category] || category;
};

export default TemplateCard;