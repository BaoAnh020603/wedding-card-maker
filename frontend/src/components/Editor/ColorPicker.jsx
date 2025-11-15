import React from 'react';
import './Editor.css';

const presetColors = [
  '#ffffff', '#f8f8f8', '#f0f0f0', '#e0e0e0',
  '#fff5f5', '#ffe4e1', '#ffd1d1', '#ffb3ba',
  '#fff5e6', '#ffe4b3', '#ffd699', '#ffc266',
  '#f0fff4', '#d4edda', '#b8e6c3', '#9dd9ad',
  '#e3f2fd', '#bbdefb', '#90caf9', '#64b5f6',
  '#f3e5f5', '#e1bee7', '#ce93d8', '#ba68c8',
  '#333333', '#666666', '#999999', '#cccccc'
];

const ColorPicker = ({ color, onChange }) => {
  return (
    <div className="color-picker-panel">
      <h3>Màu nền</h3>

      <div className="form-group">
        <label>Chọn màu tùy chỉnh</label>
        <div className="custom-color-picker">
          <input
            type="color"
            className="color-input-large"
            value={color}
            onChange={(e) => onChange(e.target.value)}
          />
          <input
            type="text"
            className="input color-hex-input"
            value={color}
            onChange={(e) => onChange(e.target.value)}
            placeholder="#ffffff"
          />
        </div>
      </div>

      <div className="form-group">
        <label>Hoặc chọn màu có sẵn</label>
        <div className="preset-colors">
          {presetColors.map((presetColor) => (
            <button
              key={presetColor}
              className={`color-swatch ${color === presetColor ? 'active' : ''}`}
              style={{ backgroundColor: presetColor }}
              onClick={() => onChange(presetColor)}
              title={presetColor}
            />
          ))}
        </div>
      </div>

      <div className="color-info">
        <p>
          <strong>Mẹo:</strong> Chọn màu nền phù hợp với chủ đề đám cưới của bạn. 
          Màu sáng tạo cảm giác nhẹ nhàng, trong khi màu đậm tạo sự sang trọng.
        </p>
      </div>
    </div>
  );
};

export default ColorPicker;