const nodemailer = require('nodemailer');

// Cấu hình email transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail', // hoặc 'outlook', 'yahoo'
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD
    }
  });
};

// Template email
const getEmailTemplate = (cardData, senderName, message) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Wedding Invitation</title>
      <style>
        body {
          font-family: 'Arial', sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 600px;
          margin: 0 auto;
          padding: 20px;
          background-color: #f5f5f5;
        }
        .container {
          background: white;
          padding: 40px;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        .header {
          text-align: center;
          margin-bottom: 30px;
          padding-bottom: 20px;
          border-bottom: 2px solid #d4af37;
        }
        .header h1 {
          color: #d4af37;
          margin: 0 0 10px 0;
          font-size: 28px;
        }
        .content {
          margin-bottom: 30px;
        }
        .card-preview {
          text-align: center;
          margin: 30px 0;
          padding: 20px;
          background: #f8f9fa;
          border-radius: 8px;
        }
        .card-preview img {
          max-width: 100%;
          height: auto;
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
        .message {
          background: #fff8e1;
          padding: 20px;
          border-left: 4px solid #d4af37;
          margin: 20px 0;
          border-radius: 4px;
        }
        .footer {
          text-align: center;
          padding-top: 20px;
          border-top: 1px solid #e0e0e0;
          color: #666;
          font-size: 14px;
        }
        .button {
          display: inline-block;
          padding: 12px 30px;
          background: linear-gradient(135deg, #d4af37 0%, #f4d03f 100%);
          color: white;
          text-decoration: none;
          border-radius: 6px;
          margin: 20px 0;
          font-weight: bold;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>💒 Wedding Invitation</h1>
          <p>Bạn đã nhận được thiệp cưới từ ${senderName}</p>
        </div>
        
        <div class="content">
          <p>Xin chào,</p>
          <p>${senderName} đã gửi cho bạn một thiệp cưới đặc biệt!</p>
          
          ${message ? `
            <div class="message">
              <strong>Lời nhắn:</strong><br>
              ${message}
            </div>
          ` : ''}
          
          <div class="card-preview">
            <h3>Xem trước thiệp cưới:</h3>
            <img src="${cardData.previewImage}" alt="Wedding Card" />
          </div>
          
          <div style="text-align: center;">
            <a href="${process.env.FRONTEND_URL}/card/${cardData._id}" class="button">
              Xem thiệp đầy đủ
            </a>
          </div>
        </div>
        
        <div class="footer">
          <p>Email này được gửi từ Wedding Card Maker</p>
          <p>© 2024 Wedding Card Maker. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Hàm gửi email
const sendCardEmail = async (to, cardData, senderName, message) => {
  try {
    const transporter = createTransporter();
    
    const mailOptions = {
      from: `"Wedding Card Maker" <${process.env.EMAIL_USER}>`,
      to: to,
      subject: `💒 ${senderName} đã gửi thiệp cưới cho bạn!`,
      html: getEmailTemplate(cardData, senderName, message)
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent: ' + info.messageId);
    return info;
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
};

module.exports = { sendCardEmail };