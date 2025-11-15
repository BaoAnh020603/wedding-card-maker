import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { templateAPI, cardAPI } from '../../services/api';
import TextEditor from './TextEditor';
import ImageUploader from './ImageUploader';
import ColorPicker from './ColorPicker';
import StickerPicker from './StickerPicker';
import PrintCard from '../PrintCard/PrintCard';
import HistoryPanel from '../History/HistoryPanel';
import PDFExport from '../PDFExport/PDFExport';
import { 
  Save, Download, ArrowLeft, Type, Image as ImageIcon, 
  Palette, Undo, Redo, Printer, FileText,
  Sticker as StickerIcon, RotateCw, Trash2,
  History as HistoryIcon
} from 'lucide-react';
import html2canvas from 'html2canvas';
import './Editor.css';

const CardEditor = () => {
  const { templateId, cardId } = useParams();
  const navigate = useNavigate();
  const canvasRef = useRef(null);

  const [template, setTemplate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  
  // Editor state
  const [activeTab, setActiveTab] = useState('text');
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');
  const [backgroundImage, setBackgroundImage] = useState('');
  const [textElements, setTextElements] = useState([]);
  const [imageElements, setImageElements] = useState([]);
  const [stickerElements, setStickerElements] = useState([]);
  const [selectedElement, setSelectedElement] = useState(null);
  const [selectedSticker, setSelectedSticker] = useState(null);
  const [cardTitle, setCardTitle] = useState('Thiệp Cưới Của Tôi');
  
  // History state
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  
  // Modal states
  const [showPrint, setShowPrint] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [showPDFExport, setShowPDFExport] = useState(false);

  useEffect(() => {
    if (cardId) {
      loadCard();
    } else if (templateId) {
      loadTemplate();
    }
  }, [templateId, cardId]);

  const loadTemplate = async () => {
    try {
      setLoading(true);
      const response = await templateAPI.getById(templateId);
      const tpl = response.data.template;
      
      setTemplate(tpl);
      setBackgroundColor(tpl.layout.backgroundColor);
      setBackgroundImage(tpl.layout.backgroundImage || '');
      
      // Initialize text elements
      const texts = tpl.layout.textAreas.map(area => ({
        id: area.id,
        text: area.defaultText,
        x: area.x,
        y: area.y,
        width: area.width,
        fontSize: area.fontSize,
        fontFamily: area.fontFamily,
        color: area.color,
        textAlign: area.textAlign,
        type: area.type
      }));
      setTextElements(texts);
      
      // Initialize image elements
      const images = tpl.layout.imageAreas.map(area => ({
        id: area.id,
        imageUrl: area.defaultImage,
        x: area.x,
        y: area.y,
        width: area.width,
        height: area.height,
        type: area.type
      }));
      setImageElements(images);
      
      // Initialize empty sticker elements
      setStickerElements([]);
      
      saveToHistory();
    } catch (err) {
      setError('Không thể tải template');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadCard = async () => {
    try {
      setLoading(true);
      const response = await cardAPI.getById(cardId);
      const card = response.data.card;
      
      setTemplate(card.templateId);
      setCardTitle(card.title);
      setBackgroundColor(card.customData.backgroundColor);
      setBackgroundImage(card.customData.backgroundImage || '');
      setTextElements(card.customData.textElements);
      setImageElements(card.customData.imageElements);
      setStickerElements(card.customData.stickerElements || []);
      
      saveToHistory();
    } catch (err) {
      setError('Không thể tải thiệp');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const saveToHistory = () => {
    const state = {
      backgroundColor,
      backgroundImage,
      textElements: [...textElements],
      imageElements: [...imageElements],
      stickerElements: [...stickerElements]
    };
    
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(state);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const undo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      const state = history[newIndex];
      
      setBackgroundColor(state.backgroundColor);
      setBackgroundImage(state.backgroundImage);
      setTextElements(state.textElements);
      setImageElements(state.imageElements);
      setStickerElements(state.stickerElements);
      setHistoryIndex(newIndex);
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      const state = history[newIndex];
      
      setBackgroundColor(state.backgroundColor);
      setBackgroundImage(state.backgroundImage);
      setTextElements(state.textElements);
      setImageElements(state.imageElements);
      setStickerElements(state.stickerElements);
      setHistoryIndex(newIndex);
    }
  };

  const updateTextElement = (id, updates) => {
    setTextElements(prev => 
      prev.map(el => el.id === id ? { ...el, ...updates } : el)
    );
    setTimeout(saveToHistory, 300);
  };

  const updateImageElement = (id, updates) => {
    setImageElements(prev => 
      prev.map(el => el.id === id ? { ...el, ...updates } : el)
    );
    setTimeout(saveToHistory, 300);
  };

  const handleBackgroundColorChange = (color) => {
    setBackgroundColor(color);
    setTimeout(saveToHistory, 300);
  };

  // Sticker functions
  const handleAddSticker = (sticker) => {
    setStickerElements([...stickerElements, sticker]);
    setTimeout(saveToHistory, 300);
  };

  const handleDeleteSticker = (id) => {
    setStickerElements(stickerElements.filter(s => s.id !== id));
    setSelectedSticker(null);
    setTimeout(saveToHistory, 300);
  };

  const updateStickerElement = (id, updates) => {
    setStickerElements(prev =>
      prev.map(el => el.id === id ? { ...el, ...updates } : el)
    );
    setTimeout(saveToHistory, 300);
  };

  const rotateSticker = (id) => {
    const sticker = stickerElements.find(s => s.id === id);
    if (sticker) {
      updateStickerElement(id, { 
        rotation: ((sticker.rotation || 0) + 15) % 360 
      });
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      
      const customData = {
        backgroundColor,
        backgroundImage,
        textElements,
        imageElements,
        stickerElements
      };

      if (cardId) {
        await cardAPI.update(cardId, { title: cardTitle, customData });
      } else {
        const response = await cardAPI.create({
          templateId,
          title: cardTitle,
          customData
        });
        navigate(`/editor/card/${response.data.card._id}`, { replace: true });
      }
      
      alert('Đã lưu thiệp thành công!');
    } catch (err) {
      alert('Không thể lưu thiệp');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleDownload = async () => {
    try {
      const canvas = await html2canvas(canvasRef.current, {
        scale: 2,
        backgroundColor: null,
        logging: false
      });
      
      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${cardTitle}.png`;
        link.click();
        URL.revokeObjectURL(url);
      });
    } catch (err) {
      alert('Không thể tải xuống');
      console.error(err);
    }
  };

  const handlePrint = () => {
    // Lưu trước khi in
    handleSave().then(() => {
      setShowPrint(true);
    });
  };

  const handleRestoreFromHistory = (restoredCard) => {
    setBackgroundColor(restoredCard.customData.backgroundColor);
    setBackgroundImage(restoredCard.customData.backgroundImage || '');
    setTextElements(restoredCard.customData.textElements);
    setImageElements(restoredCard.customData.imageElements);
    setStickerElements(restoredCard.customData.stickerElements || []);
    
    setHistory([]);
    setHistoryIndex(-1);
    saveToHistory();
    
    alert('Đã khôi phục thành công!');
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-page">
        <p>{error}</p>
        <button className="btn btn-primary" onClick={() => navigate('/templates')}>
          Quay lại
        </button>
      </div>
    );
  }

  return (
    <div className="editor-container">
      {/* Header */}
      <div className="editor-header">
        <div className="editor-header-left">
          <button className="btn btn-secondary" onClick={() => navigate('/templates')}>
            <ArrowLeft size={20} />
            Quay lại
          </button>
          <input
            type="text"
            className="card-title-input"
            value={cardTitle}
            onChange={(e) => setCardTitle(e.target.value)}
            placeholder="Tên thiệp..."
          />
        </div>
        
        <div className="editor-header-right">
          {/* Nút History - CHỈ hiển thị khi đã có cardId */}
          {cardId && (
            <button 
              className="btn btn-outline"
              onClick={() => setShowHistory(true)}
              title="Xem lịch sử"
            >
              <HistoryIcon size={20} />
            </button>
          )}
          
          <button 
            className="btn btn-outline"
            onClick={undo}
            disabled={historyIndex <= 0}
            title="Hoàn tác"
          >
            <Undo size={20} />
          </button>
          
          <button 
            className="btn btn-outline"
            onClick={redo}
            disabled={historyIndex >= history.length - 1}
            title="Làm lại"
          >
            <Redo size={20} />
          </button>
          
          <button 
            className="btn btn-outline"
            onClick={handlePrint}
            title="In thiệp"
          >
            <Printer size={20} />
            In
          </button>
          
          <button 
            className="btn btn-outline"
            onClick={() => setShowPDFExport(true)}
            title="Export PDF"
          >
            <FileText size={20} />
            PDF
          </button>
          
          <button 
            className="btn btn-secondary" 
            onClick={handleDownload}
            title="Tải xuống PNG"
          >
            <Download size={20} />
            PNG
          </button>
          
          <button 
            className="btn btn-primary" 
            onClick={handleSave}
            disabled={saving}
          >
            <Save size={20} />
            {saving ? 'Đang lưu...' : 'Lưu'}
          </button>
        </div>
      </div>

      <div className="editor-content">
        {/* Sidebar */}
        <div className="editor-sidebar">
          <div className="editor-tabs">
            <button
              className={`tab-btn ${activeTab === 'text' ? 'active' : ''}`}
              onClick={() => setActiveTab('text')}
            >
              <Type size={20} />
              Văn bản
            </button>
            <button
              className={`tab-btn ${activeTab === 'image' ? 'active' : ''}`}
              onClick={() => setActiveTab('image')}
            >
              <ImageIcon size={20} />
              Hình ảnh
            </button>
            <button
              className={`tab-btn ${activeTab === 'sticker' ? 'active' : ''}`}
              onClick={() => setActiveTab('sticker')}
            >
              <StickerIcon size={20} />
              Sticker
            </button>
            <button
              className={`tab-btn ${activeTab === 'background' ? 'active' : ''}`}
              onClick={() => setActiveTab('background')}
            >
              <Palette size={20} />
              Nền
            </button>
          </div>

          <div className="editor-panel">
            {activeTab === 'text' && (
              <TextEditor
                textElements={textElements}
                selectedElement={selectedElement}
                onSelectElement={setSelectedElement}
                onUpdateElement={updateTextElement}
              />
            )}

            {activeTab === 'image' && (
              <ImageUploader
                imageElements={imageElements}
                selectedElement={selectedElement}
                onSelectElement={setSelectedElement}
                onUpdateElement={updateImageElement}
              />
            )}

            {activeTab === 'sticker' && (
              <StickerPicker
                onAddSticker={handleAddSticker}
                isPremium={true} // Thay bằng usePremium() nếu đã implement
              />
            )}

            {activeTab === 'background' && (
              <ColorPicker
                color={backgroundColor}
                onChange={handleBackgroundColorChange}
              />
            )}
          </div>
        </div>

        {/* Canvas */}
        <div className="editor-canvas-wrapper">
          <div className="canvas-container">
            <div
              ref={canvasRef}
              className="card-canvas"
              style={{
                backgroundColor,
                backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'none',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                width: '400px',
                height: '600px',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Render text elements */}
              {textElements.map((element) => (
                <div
                  key={element.id}
                  className={`canvas-element text-element ${
                    selectedElement?.id === element.id ? 'selected' : ''
                  }`}
                  style={{
                    position: 'absolute',
                    left: `${element.x}px`,
                    top: `${element.y}px`,
                    width: `${element.width}px`,
                    fontSize: `${element.fontSize}px`,
                    fontFamily: element.fontFamily,
                    color: element.color,
                    textAlign: element.textAlign,
                    cursor: 'pointer',
                    whiteSpace: 'pre-wrap',
                    wordWrap: 'break-word'
                  }}
                  onClick={() => setSelectedElement(element)}
                >
                  {element.text}
                </div>
              ))}

              {/* Render image elements */}
              {imageElements.map((element) => (
                <div
                  key={element.id}
                  className={`canvas-element image-element ${
                    selectedElement?.id === element.id ? 'selected' : ''
                  }`}
                  style={{
                    position: 'absolute',
                    left: `${element.x}px`,
                    top: `${element.y}px`,
                    width: `${element.width}px`,
                    height: `${element.height}px`,
                    cursor: 'pointer'
                  }}
                  onClick={() => setSelectedElement(element)}
                >
                  {element.imageUrl ? (
                    <img
                      src={element.imageUrl}
                      alt=""
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        borderRadius: '4px'
                      }}
                    />
                  ) : (
                    <div className="placeholder-image">
                      <ImageIcon size={32} />
                      <span>Chọn ảnh</span>
                    </div>
                  )}
                </div>
              ))}

              {/* Render sticker elements */}
              {stickerElements.map((element) => (
                <div
                  key={element.id}
                  className={`canvas-element sticker-element ${
                    selectedSticker?.id === element.id ? 'selected' : ''
                  }`}
                  style={{
                    position: 'absolute',
                    left: `${element.x}px`,
                    top: `${element.y}px`,
                    width: `${element.width}px`,
                    height: `${element.height}px`,
                    transform: `rotate(${element.rotation || 0}deg)`,
                    opacity: element.opacity || 1,
                    cursor: 'move'
                  }}
                  onClick={() => setSelectedSticker(element)}
                >
                  <img
                    src={element.stickerUrl}
                    alt=""
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain'
                    }}
                  />
                  
                  {selectedSticker?.id === element.id && (
                    <div className="sticker-controls">
                      <button
                        className="sticker-control-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          rotateSticker(element.id);
                        }}
                        title="Xoay"
                      >
                        <RotateCw size={14} />
                      </button>
                      <button
                        className="sticker-control-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteSticker(element.id);
                        }}
                        title="Xóa"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showPrint && (
        <PrintCard
          card={{
            customData: {
              backgroundColor,
              backgroundImage,
              textElements,
              imageElements,
              stickerElements
            }
          }}
          onClose={() => setShowPrint(false)}
        />
      )}

      {showHistory && (
        <HistoryPanel
          cardId={cardId}
          onClose={() => setShowHistory(false)}
          onRestore={handleRestoreFromHistory}
        />
      )}

      {showPDFExport && (
        <PDFExport
          cardRef={canvasRef}
          cardTitle={cardTitle}
          onClose={() => setShowPDFExport(false)}
        />
      )}
    </div>
  );
};

export default CardEditor;