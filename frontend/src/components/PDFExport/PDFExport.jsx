import React, { useState } from 'react';
import { FileText, Download, X, CheckCircle } from 'lucide-react';
import { exportToPDF, exportToCustomPDF } from '../../utils/pdfExport';
import './PDFExport.css';

const PDFExport = ({ cardRef, cardTitle, onClose }) => {
  const [exporting, setExporting] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState('a4');
  const [selectedQuality, setSelectedQuality] = useState(2);
  const [customSize, setCustomSize] = useState({ width: 210, height: 297 });
  const [success, setSuccess] = useState(false);

  const formats = [
    { id: 'a4', name: 'A4', size: '210 x 297 mm', width: 210, height: 297 },
    { id: 'a5', name: 'A5', size: '148 x 210 mm', width: 148, height: 210 },
    { id: 'letter', name: 'Letter', size: '8.5 x 11 inch', width: 216, height: 279 },
    { id: '4x6', name: '4x6 inch', size: 'Postcard', width: 102, height: 152 },
    { id: '5x7', name: '5x7 inch', size: 'Standard', width: 127, height: 178 },
    { id: 'custom', name: 'Tùy chỉnh', size: 'Custom size' }
  ];

  const qualities = [
    { value: 1, label: 'Thấp (Nhanh)', desc: 'Dung lượng nhỏ' },
    { value: 2, label: 'Cao (Khuyên dùng)', desc: 'Cân bằng' },
    { value: 3, label: 'Rất cao', desc: 'In ấn chuyên nghiệp' }
  ];

  const handleExport = async () => {
    if (!cardRef.current) {
      alert('Không tìm thấy thiệp để export');
      return;
    }

    setExporting(true);

    try {
      let result;
      const filename = `${cardTitle || 'wedding-card'}.pdf`;

      if (selectedFormat === 'custom') {
        result = await exportToCustomPDF(
          cardRef.current,
          filename,
          customSize
        );
      } else {
        const format = formats.find(f => f.id === selectedFormat);
        result = await exportToPDF(
          cardRef.current,
          filename,
          {
            quality: selectedQuality,
            format: selectedFormat,
            orientation: format.width > format.height ? 'landscape' : 'portrait'
          }
        );
      }

      if (result.success) {
        setSuccess(true);
        setTimeout(() => {
          onClose();
        }, 2000);
      } else {
        alert('Không thể export PDF: ' + result.error);
      }
    } catch (error) {
      alert('Đã xảy ra lỗi khi export PDF');
      console.error(error);
    } finally {
      setExporting(false);
    }
  };

  if (success) {
    return (
      <div className="pdf-overlay" onClick={onClose}>
        <div className="pdf-modal success-modal" onClick={e => e.stopPropagation()}>
          <div className="success-icon">
            <CheckCircle size={64} />
          </div>
          <h2>Export thành công!</h2>
          <p>File PDF đã được tải xuống</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pdf-overlay" onClick={onClose}>
      <div className="pdf-modal" onClick={e => e.stopPropagation()}>
        <div className="pdf-header">
          <h2>
            <FileText size={24} />
            Export PDF
          </h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="pdf-content">
          {/* Format Selection */}
          <div className="pdf-section">
            <h3>Kích thước trang</h3>
            <div className="format-grid">
              {formats.map(format => (
                <div
                  key={format.id}
                  className={`format-option ${selectedFormat === format.id ? 'selected' : ''}`}
                  onClick={() => setSelectedFormat(format.id)}
                >
                  <div className="format-name">{format.name}</div>
                  <div className="format-size">{format.size}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Custom Size */}
          {selectedFormat === 'custom' && (
            <div className="pdf-section">
              <h3>Kích thước tùy chỉnh (mm)</h3>
              <div className="custom-size-inputs">
                <div className="input-group">
                  <label>Chiều rộng</label>
                  <input
                    type="number"
                    className="input"
                    value={customSize.width}
                    onChange={(e) => setCustomSize({ ...customSize, width: parseInt(e.target.value) })}
                    min={50}
                    max={500}
                  />
                </div>
                <div className="input-group">
                  <label>Chiều cao</label>
                  <input
                    type="number"
                    className="input"
                    value={customSize.height}
                    onChange={(e) => setCustomSize({ ...customSize, height: parseInt(e.target.value) })}
                    min={50}
                    max={500}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Quality Selection */}
          <div className="pdf-section">
            <h3>Chất lượng</h3>
            <div className="quality-options">
              {qualities.map(quality => (
                <div
                  key={quality.value}
                  className={`quality-option ${selectedQuality === quality.value ? 'selected' : ''}`}
                  onClick={() => setSelectedQuality(quality.value)}
                >
                  <div className="quality-label">{quality.label}</div>
                  <div className="quality-desc">{quality.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="pdf-info">
            <p>
              💡 <strong>Mẹo:</strong> Chọn chất lượng "Rất cao" cho in ấn chuyên nghiệp. 
              Chất lượng "Cao" phù hợp cho hầu hết trường hợp.
            </p>
          </div>
        </div>

        <div className="pdf-actions">
          <button className="btn btn-secondary" onClick={onClose}>
            Hủy
          </button>
          <button 
            className="btn btn-primary"
            onClick={handleExport}
            disabled={exporting}
          >
            {exporting ? (
              <>
                <div className="spinner-small"></div>
                Đang export...
              </>
            ) : (
              <>
                <Download size={20} />
                Tải PDF
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PDFExport;