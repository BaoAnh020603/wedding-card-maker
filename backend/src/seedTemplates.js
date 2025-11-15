require('dotenv').config();
const mongoose = require('mongoose');
const Template = require('./models/Template');

const templates = [
  {
    name: 'Classic Elegance',
    description: 'Thiết kế cổ điển thanh lịch',
    category: 'classic',
    thumbnail: 'https://via.placeholder.com/400x600/f8f8f8/333333?text=Classic+Elegance',
    layout: {
      type: 'vertical',
      backgroundColor: '#f8f8f8',
      textAreas: [
        {
          id: 'title',
          type: 'title',
          defaultText: 'WEDDING INVITATION',
          x: 50,
          y: 50,
          width: 300,
          fontSize: 24,
          fontFamily: 'Playfair Display',
          color: '#333333',
          textAlign: 'center'
        },
        {
          id: 'names',
          type: 'names',
          defaultText: 'Nguyễn Văn A & Trần Thị B',
          x: 50,
          y: 250,
          width: 300,
          fontSize: 32,
          fontFamily: 'Playfair Display',
          color: '#d4af37',
          textAlign: 'center'
        },
        {
          id: 'date',
          type: 'date',
          defaultText: '25.12.2024',
          x: 50,
          y: 350,
          width: 300,
          fontSize: 20,
          fontFamily: 'Lato',
          color: '#666666',
          textAlign: 'center'
        },
        {
          id: 'location',
          type: 'location',
          defaultText: 'Nhà hàng tiệc cưới ABC\nQuận 1, TP.HCM',
          x: 50,
          y: 400,
          width: 300,
          fontSize: 16,
          fontFamily: 'Lato',
          color: '#666666',
          textAlign: 'center'
        }
      ],
      imageAreas: [
        {
          id: 'photo',
          type: 'photo',
          x: 100,
          y: 120,
          width: 200,
          height: 200,
          defaultImage: 'https://via.placeholder.com/200x200/cccccc/666666?text=Your+Photo'
        }
      ]
    },
    isPremium: false
  },
  {
    name: 'Modern Minimalist',
    description: 'Phong cách hiện đại tối giản',
    category: 'modern',
    thumbnail: 'https://via.placeholder.com/400x600/ffffff/000000?text=Modern+Minimalist',
    layout: {
      type: 'vertical',
      backgroundColor: '#ffffff',
      textAreas: [
        {
          id: 'title',
          type: 'title',
          defaultText: 'WE ARE GETTING MARRIED',
          x: 50,
          y: 80,
          width: 300,
          fontSize: 20,
          fontFamily: 'Montserrat',
          color: '#000000',
          textAlign: 'center'
        },
        {
          id: 'names',
          type: 'names',
          defaultText: 'A & B',
          x: 50,
          y: 280,
          width: 300,
          fontSize: 48,
          fontFamily: 'Montserrat',
          color: '#000000',
          textAlign: 'center'
        },
        {
          id: 'date',
          type: 'date',
          defaultText: 'December 25, 2024',
          x: 50,
          y: 380,
          width: 300,
          fontSize: 18,
          fontFamily: 'Lato',
          color: '#666666',
          textAlign: 'center'
        }
      ],
      imageAreas: [
        {
          id: 'photo',
          type: 'photo',
          x: 75,
          y: 140,
          width: 250,
          height: 120,
          defaultImage: 'https://via.placeholder.com/250x120/f0f0f0/999999?text=Photo'
        }
      ]
    },
    isPremium: false
  },
  {
    name: 'Romantic Floral',
    description: 'Lãng mạn với hoa văn',
    category: 'floral',
    thumbnail: 'https://via.placeholder.com/400x600/fff5f5/ff69b4?text=Romantic+Floral',
    layout: {
      type: 'vertical',
      backgroundColor: '#fff5f5',
      textAreas: [
        {
          id: 'title',
          type: 'title',
          defaultText: '💐 Save The Date 💐',
          x: 50,
          y: 60,
          width: 300,
          fontSize: 22,
          fontFamily: 'Dancing Script',
          color: '#ff69b4',
          textAlign: 'center'
        },
        {
          id: 'names',
          type: 'names',
          defaultText: 'Anh & Em',
          x: 50,
          y: 260,
          width: 300,
          fontSize: 36,
          fontFamily: 'Dancing Script',
          color: '#d4557f',
          textAlign: 'center'
        },
        {
          id: 'date',
          type: 'date',
          defaultText: '25 Tháng 12, 2024',
          x: 50,
          y: 340,
          width: 300,
          fontSize: 18,
          fontFamily: 'Lato',
          color: '#ff69b4',
          textAlign: 'center'
        },
        {
          id: 'message',
          type: 'message',
          defaultText: 'Hân hạnh được đón tiếp',
          x: 50,
          y: 450,
          width: 300,
          fontSize: 16,
          fontFamily: 'Lato',
          color: '#666666',
          textAlign: 'center'
        }
      ],
      imageAreas: [
        {
          id: 'photo',
          type: 'photo',
          x: 125,
          y: 140,
          width: 150,
          height: 150,
          defaultImage: 'https://via.placeholder.com/150x150/ffb6c1/ff1493?text=♥'
        }
      ]
    },
    isPremium: false
  },
  {
    name: 'Gold Luxury',
    description: 'Sang trọng với tone màu vàng gold',
    category: 'elegant',
    thumbnail: 'https://via.placeholder.com/400x600/fff8e1/d4af37?text=Gold+Luxury',
    layout: {
      type: 'vertical',
      backgroundColor: '#fff8e1',
      textAreas: [
        {
          id: 'title',
          type: 'title',
          defaultText: '💍 WEDDING INVITATION 💍',
          x: 50,
          y: 80,
          width: 300,
          fontSize: 22,
          fontFamily: 'Playfair Display',
          color: '#d4af37',
          textAlign: 'center'
        },
        {
          id: 'names',
          type: 'names',
          defaultText: 'JOHN & JANE',
          x: 50,
          y: 280,
          width: 300,
          fontSize: 40,
          fontFamily: 'Playfair Display',
          color: '#8b6914',
          textAlign: 'center'
        },
        {
          id: 'date',
          type: 'date',
          defaultText: 'Saturday, December 25, 2024',
          x: 50,
          y: 360,
          width: 300,
          fontSize: 16,
          fontFamily: 'Lato',
          color: '#666666',
          textAlign: 'center'
        },
        {
          id: 'location',
          type: 'location',
          defaultText: 'The Grand Ballroom\n123 Luxury Street',
          x: 50,
          y: 410,
          width: 300,
          fontSize: 14,
          fontFamily: 'Lato',
          color: '#666666',
          textAlign: 'center'
        }
      ],
      imageAreas: [
        {
          id: 'photo',
          type: 'photo',
          x: 125,
          y: 150,
          width: 150,
          height: 150,
          defaultImage: 'https://via.placeholder.com/150x150/d4af37/ffffff?text=♥'
        }
      ]
    },
    isPremium: true
  },
  // TEMPLATE MỚI 2: Minimalist Black
  {
    name: 'Minimalist Black',
    description: 'Tối giản hiện đại với màu đen trắng',
    category: 'modern',
    thumbnail: 'https://via.placeholder.com/400x600/000000/ffffff?text=Minimalist',
    layout: {
      type: 'vertical',
      backgroundColor: '#000000',
      textAreas: [
        {
          id: 'title',
          type: 'title',
          defaultText: 'TOGETHER',
          x: 50,
          y: 100,
          width: 300,
          fontSize: 18,
          fontFamily: 'Montserrat',
          color: '#ffffff',
          textAlign: 'center'
        },
        {
          id: 'names',
          type: 'names',
          defaultText: 'A & B',
          x: 50,
          y: 250,
          width: 300,
          fontSize: 60,
          fontFamily: 'Montserrat',
          color: '#ffffff',
          textAlign: 'center'
        },
        {
          id: 'date',
          type: 'date',
          defaultText: '25.12.2024',
          x: 50,
          y: 350,
          width: 300,
          fontSize: 20,
          fontFamily: 'Montserrat',
          color: '#cccccc',
          textAlign: 'center'
        }
      ],
      imageAreas: [
        {
          id: 'photo',
          type: 'photo',
          x: 150,
          y: 140,
          width: 100,
          height: 100,
          defaultImage: 'https://via.placeholder.com/100x100/ffffff/000000?text=♡'
        }
      ]
    },
    isPremium: false
  },
  // TEMPLATE MỚI 3: Vintage Rose
  {
    name: 'Vintage Rose',
    description: 'Cổ điển lãng mạn với hoa hồng',
    category: 'romantic',
    thumbnail: 'https://via.placeholder.com/400x600/fce4ec/880e4f?text=Vintage+Rose',
    layout: {
      type: 'vertical',
      backgroundColor: '#fce4ec',
      textAreas: [
        {
          id: 'title',
          type: 'title',
          defaultText: '~ You Are Invited ~',
          x: 50,
          y: 70,
          width: 300,
          fontSize: 20,
          fontFamily: 'Dancing Script',
          color: '#880e4f',
          textAlign: 'center'
        },
        {
          id: 'names',
          type: 'names',
          defaultText: 'Emily & Michael',
          x: 50,
          y: 270,
          width: 300,
          fontSize: 38,
          fontFamily: 'Dancing Script',
          color: '#ad1457',
          textAlign: 'center'
        },
        {
          id: 'date',
          type: 'date',
          defaultText: 'December 25, 2024',
          x: 50,
          y: 340,
          width: 300,
          fontSize: 16,
          fontFamily: 'Lato',
          color: '#666666',
          textAlign: 'center'
        },
        {
          id: 'message',
          type: 'message',
          defaultText: 'Celebrate with us on our special day',
          x: 50,
          y: 450,
          width: 300,
          fontSize: 14,
          fontFamily: 'Lato',
          color: '#888888',
          textAlign: 'center'
        }
      ],
      imageAreas: [
        {
          id: 'photo',
          type: 'photo',
          x: 100,
          y: 150,
          width: 200,
          height: 100,
          defaultImage: 'https://via.placeholder.com/200x100/f8bbd0/c2185b?text=🌹'
        }
      ]
    },
    isPremium: true
  },
  // TEMPLATE MỚI 4: Beach Tropical
  {
    name: 'Beach Tropical',
    description: 'Phong cách biển nhiệt đới',
    category: 'modern',
    thumbnail: 'https://via.placeholder.com/400x600/e0f2f1/00695c?text=Beach+Tropical',
    layout: {
      type: 'vertical',
      backgroundColor: '#e0f2f1',
      textAreas: [
        {
          id: 'title',
          type: 'title',
          defaultText: '🌴 BEACH WEDDING 🌴',
          x: 50,
          y: 80,
          width: 300,
          fontSize: 24,
          fontFamily: 'Montserrat',
          color: '#00695c',
          textAlign: 'center'
        },
        {
          id: 'names',
          type: 'names',
          defaultText: 'Sarah & Tom',
          x: 50,
          y: 280,
          width: 300,
          fontSize: 36,
          fontFamily: 'Dancing Script',
          color: '#004d40',
          textAlign: 'center'
        },
        {
          id: 'date',
          type: 'date',
          defaultText: 'Summer 2024',
          x: 50,
          y: 350,
          width: 300,
          fontSize: 18,
          fontFamily: 'Lato',
          color: '#00897b',
          textAlign: 'center'
        },
        {
          id: 'location',
          type: 'location',
          defaultText: 'Sunset Beach Resort',
          x: 50,
          y: 400,
          width: 300,
          fontSize: 16,
          fontFamily: 'Lato',
          color: '#666666',
          textAlign: 'center'
        }
      ],
      imageAreas: [
        {
          id: 'photo',
          type: 'photo',
          x: 125,
          y: 150,
          width: 150,
          height: 150,
          defaultImage: 'https://via.placeholder.com/150x150/80cbc4/ffffff?text=🏝️'
        }
      ]
    },
    isPremium: false
  },
  // TEMPLATE MỚI 5: Royal Purple
  {
    name: 'Royal Purple',
    description: 'Hoàng gia với màu tím sang trọng',
    category: 'elegant',
    thumbnail: 'https://via.placeholder.com/400x600/f3e5f5/6a1b9a?text=Royal+Purple',
    layout: {
      type: 'vertical',
      backgroundColor: '#f3e5f5',
      textAreas: [
        {
          id: 'title',
          type: 'title',
          defaultText: '👑 ROYAL INVITATION 👑',
          x: 50,
          y: 70,
          width: 300,
          fontSize: 20,
          fontFamily: 'Playfair Display',
          color: '#6a1b9a',
          textAlign: 'center'
        },
        {
          id: 'names',
          type: 'names',
          defaultText: 'Victoria & Edward',
          x: 50,
          y: 260,
          width: 300,
          fontSize: 34,
          fontFamily: 'Playfair Display',
          color: '#4a148c',
          textAlign: 'center'
        },
        {
          id: 'date',
          type: 'date',
          defaultText: 'The 25th of December, 2024',
          x: 50,
          y: 340,
          width: 300,
          fontSize: 16,
          fontFamily: 'Lato',
          color: '#666666',
          textAlign: 'center'
        },
        {
          id: 'location',
          type: 'location',
          defaultText: 'Royal Palace Garden',
          x: 50,
          y: 390,
          width: 300,
          fontSize: 15,
          fontFamily: 'Lato',
          color: '#7b1fa2',
          textAlign: 'center'
        }
      ],
      imageAreas: [
        {
          id: 'photo',
          type: 'photo',
          x: 125,
          y: 140,
          width: 150,
          height: 150,
          defaultImage: 'https://via.placeholder.com/150x150/ce93d8/6a1b9a?text=♔'
        }
      ]
    },
    isPremium: true
  },
   // TEMPLATE MỚI 6: Rustic Wood
  {
    name: 'Rustic Wood',
    description: 'Phong cách đồng quê vintage',
    category: 'classic',
    thumbnail: 'https://via.placeholder.com/400x600/efebe9/5d4037?text=Rustic+Wood',
    layout: {
      type: 'vertical',
      backgroundColor: '#efebe9',
      textAreas: [
        {
          id: 'title',
          type: 'title',
          defaultText: '~ Together Forever ~',
          x: 50,
          y: 80,
          width: 300,
          fontSize: 22,
          fontFamily: 'Dancing Script',
          color: '#5d4037',
          textAlign: 'center'
        },
        {
          id: 'names',
          type: 'names',
          defaultText: 'Anna & James',
          x: 50,
          y: 270,
          width: 300,
          fontSize: 38,
          fontFamily: 'Dancing Script',
          color: '#3e2723',
          textAlign: 'center'
        },
        {
          id: 'date',
          type: 'date',
          defaultText: '12.25.2024',
          x: 50,
          y: 350,
          width: 300,
          fontSize: 18,
          fontFamily: 'Lato',
          color: '#6d4c41',
          textAlign: 'center'
        },
        {
          id: 'location',
          type: 'location',
          defaultText: 'Countryside Barn\nGreen Valley',
          x: 50,
          y: 400,
          width: 300,
          fontSize: 14,
          fontFamily: 'Lato',
          color: '#666666',
          textAlign: 'center'
        }
      ],
      imageAreas: [
        {
          id: 'photo',
          type: 'photo',
          x: 125,
          y: 150,
          width: 150,
          height: 150,
          defaultImage: 'https://via.placeholder.com/150x150/bcaaa4/5d4037?text=♥'
        }
      ]
    },
    isPremium: false
  }
];

const seedTemplates = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');
    
    // Xóa tất cả templates cũ
    await Template.deleteMany({});
    console.log('🗑️  Cleared old templates');
    
    // Thêm templates mới
    await Template.insertMany(templates);
    console.log('✅ Added sample templates');
    
    console.log(`📦 Total templates: ${templates.length}`);
    
    mongoose.connection.close();
  } catch (error) {
    console.error('❌ Error seeding templates:', error);
    process.exit(1);
  }
};

seedTemplates();