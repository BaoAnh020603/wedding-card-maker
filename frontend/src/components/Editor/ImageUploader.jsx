import React, { useState } from 'react';
import { cardAPI } from '../../services/api';
import { Upload, Trash2 } from 'lucide-react';
import './Editor.css';

const ImageUploader = ({ imageElements, selectedElement, onSelectElement, onUpdateElement }) => {
  const [uploading, setUploading] = useState(false);

  const handleImageUpload = async (elementId, file) => {
    if (!file) return;

    try {
      setUploading(true);
      const formData = new FormData();
      formData.append('image', file);

      const response = await cardAPI.uploadImage(formData);
      onUpdateElement(elementId, { imageUrl: response.data.imageUrl });
    } catch (err) {
      alert('Không thể tải ảnh lên');
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  const handleImageRemove = (elementId) => {
    onUpdateElement(elementId, { imageUrl: '' });
  };

  const handlePositionChange = (elementId, key, value) => {
    onUpdateElement(elementId, { [key]: parseInt(value) });
  };

  return (
    <div className="image-uploader-panel">
      <h3>Quản lý hình ảnh</h3>

      <div className="image-elements-list">
        {imageElements.map((element) => (
          <div
            key={element.id}
            className={`image-element-item ${
              selectedElement?.id === element.id ? 'selected' : ''
            }`}
            onClick={() => onSelectElement(element)}
          >
            <div className="element-label">
              {getElementLabel(element.type)}
            </div>

            {selectedElement?.id === element.id && (
              <div className="element-controls">
                <div className="image-preview-container">
                  {element.imageUrl ? (
                    <div className="image-preview">
                      <img src={element.imageUrl} alt="Preview" />
                      <button
                        className="remove-image-btn"
                        onClick={() => handleImageRemove(element.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ) : (
                    <div className="no-image">
                      <Upload size={32} />
                      <span>Chưa có ảnh</span>
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor={`upload-${element.id}`} className="upload-label">
                    <Upload size={16} />
                    {uploading ? 'Đang tải...' : 'Chọn ảnh mới'}
                  </label>
                  <input
                    id={`upload-${element.id}`}
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(element.id, e.target.files[0])}
                    disabled={uploading}
                    style={{ display: 'none' }}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Vị trí X</label>
                    <input
                      type="number"
                      className="input"
                      value={element.x}
                      onChange={(e) => handlePositionChange(element.id, 'x', e.target.value)}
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
                      onChange={(e) => handlePositionChange(element.id, 'y', e.target.value)}
                      min={0}
                      max={600}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Chiều rộng</label>
                    <input
                      type="number"
                      className="input"
                      value={element.width}
                      onChange={(e) => handlePositionChange(element.id, 'width', e.target.value)}
                      min={50}
                      max={400}
                    />
                  </div>

                  <div className="form-group">
                    <label>Chiều cao</label>
                    <input
                      type="number"
                      className="input"
                      value={element.height}
                      onChange={(e) => handlePositionChange(element.id, 'height', e.target.value)}
                      min={50}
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
    photo: 'Ảnh cặp đôi',
    decoration: 'Trang trí'
  };
  return labels[type] || type;
};

export default ImageUploader;