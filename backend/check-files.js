const fs = require('fs');
const path = require('path');

const requiredFiles = [
  'src/config/db.js',
  'src/models/User.js',
  'src/models/Template.js',
  'src/models/Card.js',
  'src/models/History.js',
  'src/models/Sticker.js',
  'src/models/Payment.js',
  'src/routes/auth.js',
  'src/routes/templates.js',
  'src/routes/cards.js',
  'src/routes/email.js',
  'src/routes/premium.js',
  'src/routes/stickers.js',
  'src/routes/history.js',
  'src/routes/payment.js',
  'src/controllers/authController.js',
  'src/controllers/templateController.js',
  'src/controllers/cardController.js',
  'src/controllers/emailController.js',
  'src/controllers/premiumController.js',
  'src/controllers/stickerController.js',
  'src/controllers/historyController.js',
  'src/controllers/paymentController.js',
  'src/middleware/auth.js',
  'src/middleware/upload.js',
  'src/server.js'
];

console.log('Checking required files...\n');

let missingFiles = [];

requiredFiles.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    console.log('✅', file);
  } else {
    console.log('❌', file, '- MISSING');
    missingFiles.push(file);
  }
});

console.log('\n' + '='.repeat(50));

if (missingFiles.length === 0) {
  console.log('✅ All files are present!');
} else {
  console.log('❌ Missing files:');
  missingFiles.forEach(file => console.log('  -', file));
}