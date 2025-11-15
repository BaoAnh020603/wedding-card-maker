import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

/**
 * Export card to PDF
 * @param {HTMLElement} element - DOM element to export
 * @param {string} filename - Output filename
 * @param {object} options - Export options
 */
export const exportToPDF = async (element, filename = 'wedding-card.pdf', options = {}) => {
  try {
    const {
      quality = 2,
      format = 'a4',
      orientation = 'portrait'
    } = options;

    // Tạo canvas từ element
    const canvas = await html2canvas(element, {
      scale: quality,
      backgroundColor: null,
      logging: false,
      useCORS: true,
      allowTaint: true
    });

    // Lấy kích thước ảnh
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;

    // Tạo PDF
    const pdf = new jsPDF({
      orientation: orientation,
      unit: 'px',
      format: format
    });

    // Lấy kích thước trang PDF
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    // Tính toán scale để fit vào trang
    const ratio = Math.min(pageWidth / imgWidth, pageHeight / imgHeight);
    const scaledWidth = imgWidth * ratio;
    const scaledHeight = imgHeight * ratio;

    // Center image
    const x = (pageWidth - scaledWidth) / 2;
    const y = (pageHeight - scaledHeight) / 2;

    // Thêm ảnh vào PDF
    const imgData = canvas.toDataURL('image/png');
    pdf.addImage(imgData, 'PNG', x, y, scaledWidth, scaledHeight);

    // Lưu PDF
    pdf.save(filename);

    return { success: true };
  } catch (error) {
    console.error('PDF export error:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Export multiple cards to single PDF
 * @param {Array} elements - Array of DOM elements
 * @param {string} filename - Output filename
 */
export const exportMultipleToPDF = async (elements, filename = 'wedding-cards.pdf') => {
  try {
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'px',
      format: 'a4'
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    for (let i = 0; i < elements.length; i++) {
      const element = elements[i];

      // Tạo canvas
      const canvas = await html2canvas(element, {
        scale: 2,
        backgroundColor: null,
        logging: false,
        useCORS: true
      });

      const imgWidth = canvas.width;
      const imgHeight = canvas.height;

      // Tính toán scale
      const ratio = Math.min(pageWidth / imgWidth, pageHeight / imgHeight);
      const scaledWidth = imgWidth * ratio;
      const scaledHeight = imgHeight * ratio;

      // Center
      const x = (pageWidth - scaledWidth) / 2;
      const y = (pageHeight - scaledHeight) / 2;

      // Thêm trang mới nếu không phải trang đầu
      if (i > 0) {
        pdf.addPage();
      }

      // Thêm ảnh
      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', x, y, scaledWidth, scaledHeight);
    }

    pdf.save(filename);
    return { success: true };
  } catch (error) {
    console.error('Multiple PDF export error:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Export with custom page size
 * @param {HTMLElement} element - DOM element
 * @param {string} filename - Output filename
 * @param {object} customSize - Custom size {width, height} in mm
 */
export const exportToCustomPDF = async (element, filename, customSize) => {
  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      backgroundColor: null,
      logging: false,
      useCORS: true
    });

    const pdf = new jsPDF({
      orientation: customSize.width > customSize.height ? 'landscape' : 'portrait',
      unit: 'mm',
      format: [customSize.width, customSize.height]
    });

    const imgData = canvas.toDataURL('image/png');
    const imgWidth = customSize.width;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
    pdf.save(filename);

    return { success: true };
  } catch (error) {
    console.error('Custom PDF export error:', error);
    return { success: false, error: error.message };
  }
};