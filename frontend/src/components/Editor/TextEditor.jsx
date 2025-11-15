import React from 'react';
import './Editor.css';

const fontFamilies = [
  'Playfair Display',
  'Lato',
  'Montserrat',
  'Dancing Script',
  'Arial',
  'Times New Roman',
  'Georgia',
  'Courier New'
];

const textAligns = [
  { value: 'left', label: 'Trái' },
  { value: 'center', label: 'Giữa' },
  { value: 'right', label: 'Phải' }
];

const TextEditor = ({ textElements, selectedElement, onSelectElement, onUpdateElement }) => {
  const handleTextChange = (id, text) => {
    onUpdateElement(id, { text });
  };

  const handleStyleChange = (id, key, value) => {
    onUpdateElement(id, { [key]: value });
  };

  return (
    <div className="text-editor-panel">
      <h3>Chỉnh sửa văn bản</h3>
      
      <div className="text-elements-list">
        {textElements.map((element) => (
          <div
            key={element.id}
            className={`text-element-item ${
              selectedElement?.id === element.id ? 'selected' : ''
            }`}
            onClick={() => onSelectElement(element)}
          >
            <div className="element-label">
              {getElementLabel(element.type)}
            </div>
            
            {selectedElement?.id === element.id && (
              <div className="element-controls">
                <div className="form-group">
                  <label>Nội dung</label>
                  <textarea
                    className="input"
                    value={element.text}
                    onChange={(e) => handleTextChange(element.id, e.target.value)}
                    rows={3}
                    placeholder="Nhập nội dung..."
                  />
                </div>

                <div className="form-group">
                  <label>Font chữ</label>
                  <select
                    className="input"
                    value={element.fontFamily}
                    onChange={(e) => handleStyleChange(element.id, 'fontFamily', e.target.value)}
                  >
                    {fontFamilies.map((font) => (
                      <option key={font} value={font} style={{ fontFamily: font }}>
                        {font}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Cỡ chữ</label>
                    <input
                      type="number"
                      className="input"
                      value={element.fontSize}
                      onChange={(e) => handleStyleChange(element.id, 'fontSize', parseInt(e.target.value))}
                      min={8}
                      max={72}
                    />
                  </div>

                  <div className="form-group">
                    <label>Màu chữ</label>
                    <input
                      type="color"
                      className="color-input"
                      value={element.color}
                      onChange={(e) => handleStyleChange(element.id, 'color', e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Căn lề</label>
                  <div className="align-buttons">
                    {textAligns.map((align) => (
                      <button
                        key={align.value}
                        className={`align-btn ${element.textAlign === align.value ? 'active' : ''}`}
                        onClick={() => handleStyleChange(element.id, 'textAlign', align.value)}
                      >
                        {align.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Vị trí X</label>
                    <input
                      type="number"
                      className="input"
                      value={element.x}
                      onChange={(e) => handleStyleChange(element.id, 'x', parseInt(e.target.value))}
                      min={0}
                      max={400}
                    />
                  </div>

                  <div className="form-group">
                    <label>Vị trí Y</label>
                    <input
                      type="number"
                      className="input"
                      value={element.y}
                      onChange={(e) => handleStyleChange(element.id, 'y', parseInt(e.target.value))}
                      min={0}
                      max={600}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const getElementLabel = (type) => {
  const labels = {
    title: 'Tiêu đề',
    names: 'Tên cô dâu & chú rể',
    date: 'Ngày tháng',
    location: 'Địa điểm',
    message: 'Lời nhắn'
  };
  return labels[type] || type;
};

export default TextEditor;