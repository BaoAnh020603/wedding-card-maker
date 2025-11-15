import React, { useRef } from 'react';
import { Printer, Download, X } from 'lucide-react';
import './PrintCard.css';

const PrintCard = ({ card, onClose }) => {
  const printRef = useRef(null);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    // Sẽ implement ở phần Export PDF
    alert('Tính năng Export PDF đang được phát triển');
  };

  return (
    <div className="print-overlay">
      <div className="print-modal">
        <div className="print-header no-print">
          <h2>In Thiệp Cưới</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="print-options no-print">
          <div className="option-group">
            <h3>Tùy chọn in:</h3>
            <label>
              <input type="checkbox" defaultChecked />
              In với định dạng chất lượng cao
            </label>
            <label>
              <input type="checkbox" />
              Bao gồm lề trắng
            </label>
          </div>

          <div className="option-group">
            <h3>Kích thước giấy:</h3>
            <select className="input">
              <option value="a4">A4 (210 x 297 mm)</option>
              <option value="a5">A5 (148 x 210 mm)</option>
              <option value="letter">Letter (8.5 x 11 inch)</option>
              <option value="custom">Tùy chỉnh</option>
            </select>
          </div>

          <div className="print-actions">
            <button className="btn btn-secondary" onClick={onClose}>
              Hủy
            </button>
            <button className="btn btn-outline" onClick={handleDownloadPDF}>
              <Download size={20} />
              Tải PDF
            </button>
            <button className="btn btn-primary" onClick={handlePrint}>
              <Printer size={20} />
              In Ngay
            </button>
          </div>
        </div>

        <div className="print-preview" ref={printRef}>
          <div
            className="print-card"
            style={{
              backgroundColor: card.customData?.backgroundColor,
              backgroundImage: card.customData?.backgroundImage 
                ? `url(${card.customData.backgroundImage})` 
                : 'none',
              width: '400px',
              height: '600px',
              position: 'relative',
              margin: '0 auto'
            }}
          >
            {/* Render text elements */}
            {card.customData?.textElements?.map((element) => (
              <div
                key={element.id}
                style={{
                  position: 'absolute',
                  left: `${element.x}px`,
                  top: `${element.y}px`,
                  width: `${element.width}px`,
                  fontSize: `${element.fontSize}px`,
                  fontFamily: element.fontFamily,
                  color: element.color,
                  textAlign: element.textAlign,
                  whiteSpace: 'pre-wrap'
                }}
              >
                {element.text}
              </div>
            ))}

            {/* Render image elements */}
            {card.customData?.imageElements?.map((element) => (
              <div
                key={element.id}
                style={{
                  position: 'absolute',
                  left: `${element.x}px`,
                  top: `${element.y}px`,
                  width: `${element.width}px`,
                  height: `${element.height}px`
                }}
              >
                {element.imageUrl && (
                  <img
                    src={element.imageUrl}
                    alt=""
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrintCard;