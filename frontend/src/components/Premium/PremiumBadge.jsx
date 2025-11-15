import React from 'react';
import { Crown } from 'lucide-react';
import './Premium.css';

const PremiumBadge = ({ size = 'medium' }) => {
  return (
    <div className={`premium-badge badge-${size}`}>
      <Crown size={size === 'small' ? 14 : 16} />
      <span>Premium</span>
    </div>
  );
};

export default PremiumBadge;