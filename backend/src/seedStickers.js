require('dotenv').config();
const mongoose = require('mongoose');
const Sticker = require('./models/Sticker');

const stickers = [
  // HEARTS
  {
    name: 'Red Heart',
    category: 'hearts',
    imageUrl: 'https://cdn-icons-png.flaticon.com/512/833/833472.png',
    isPremium: false,
    tags: ['love', 'heart', 'red'],
    width: 50,
    height: 50
  },
  {
    name: 'Pink Heart',
    category: 'hearts',
    imageUrl: 'https://cdn-icons-png.flaticon.com/512/2107/2107845.png',
    isPremium: false,
    tags: ['love', 'heart', 'pink'],
    width: 50,
    height: 50
  },
  {
    name: 'Heart with Arrow',
    category: 'hearts',
    imageUrl: 'https://cdn-icons-png.flaticon.com/512/833/833590.png',
    isPremium: true,
    tags: ['love', 'heart', 'arrow', 'cupid'],
    width: 60,
    height: 60
  },
  {
    name: 'Double Hearts',
    category: 'hearts',
    imageUrl: 'https://cdn-icons-png.flaticon.com/512/2107/2107957.png',
    isPremium: true,
    tags: ['love', 'hearts', 'couple'],
    width: 70,
    height: 50
  },

  // FLOWERS
  {
    name: 'Rose',
    category: 'flowers',
    imageUrl: 'https://cdn-icons-png.flaticon.com/512/2913/2913133.png',
    isPremium: false,
    tags: ['flower', 'rose', 'romantic'],
    width: 50,
    height: 60
  },
  {
    name: 'Flower Bouquet',
    category: 'flowers',
    imageUrl: 'https://cdn-icons-png.flaticon.com/512/2913/2913145.png',
    isPremium: false,
    tags: ['flowers', 'bouquet', 'wedding'],
    width: 60,
    height: 70
  },
  {
    name: 'Cherry Blossom',
    category: 'flowers',
    imageUrl: 'https://cdn-icons-png.flaticon.com/512/2917/2917995.png',
    isPremium: true,
    tags: ['flower', 'blossom', 'spring'],
    width: 60,
    height: 60
  },
  {
    name: 'Lily',
    category: 'flowers',
    imageUrl: 'https://cdn-icons-png.flaticon.com/512/2917/2917808.png',
    isPremium: true,
    tags: ['flower', 'lily', 'elegant'],
    width: 50,
    height: 70
  },

  // RINGS
  {
    name: 'Wedding Ring',
    category: 'rings',
    imageUrl: 'https://cdn-icons-png.flaticon.com/512/2917/2917995.png',
    isPremium: false,
    tags: ['ring', 'wedding', 'marriage'],
    width: 50,
    height: 50
  },
  {
    name: 'Diamond Ring',
    category: 'rings',
    imageUrl: 'https://cdn-icons-png.flaticon.com/512/2062/2062614.png',
    isPremium: true,
    tags: ['ring', 'diamond', 'engagement'],
    width: 50,
    height: 50
  },
  {
    name: 'Ring Box',
    category: 'rings',
    imageUrl: 'https://cdn-icons-png.flaticon.com/512/2062/2062556.png',
    isPremium: true,
    tags: ['ring', 'box', 'proposal'],
    width: 60,
    height: 50
  },

  // DECORATIONS
  {
    name: 'Golden Border',
    category: 'decorations',
    imageUrl: 'https://cdn-icons-png.flaticon.com/512/2917/2917242.png',
    isPremium: false,
    tags: ['border', 'frame', 'golden'],
    width: 80,
    height: 80
  },
  {
    name: 'Ribbon',
    category: 'decorations',
    imageUrl: 'https://cdn-icons-png.flaticon.com/512/2917/2917176.png',
    isPremium: false,
    tags: ['ribbon', 'decoration'],
    width: 70,
    height: 40
  },
  {
    name: 'Butterfly',
    category: 'decorations',
    imageUrl: 'https://cdn-icons-png.flaticon.com/512/2917/2917927.png',
    isPremium: true,
    tags: ['butterfly', 'nature', 'elegant'],
    width: 50,
    height: 50
  },
  {
    name: 'Dove',
    category: 'decorations',
    imageUrl: 'https://cdn-icons-png.flaticon.com/512/2917/2917788.png',
    isPremium: true,
    tags: ['dove', 'bird', 'peace'],
    width: 60,
    height: 50
  },

  // FRAMES
  {
    name: 'Circle Frame',
    category: 'frames',
    imageUrl: 'https://cdn-icons-png.flaticon.com/512/2917/2917334.png',
    isPremium: false,
    tags: ['frame', 'circle', 'border'],
    width: 100,
    height: 100
  },
  {
    name: 'Floral Frame',
    category: 'frames',
    imageUrl: 'https://cdn-icons-png.flaticon.com/512/2917/2917396.png',
    isPremium: true,
    tags: ['frame', 'floral', 'flowers'],
    width: 120,
    height: 120
  },
  {
    name: 'Ornate Frame',
    category: 'frames',
    imageUrl: 'https://cdn-icons-png.flaticon.com/512/2917/2917450.png',
    isPremium: true,
    tags: ['frame', 'ornate', 'vintage'],
    width: 100,
    height: 100
  },

  // ICONS
  {
    name: 'Wedding Cake',
    category: 'icons',
    imageUrl: 'https://cdn-icons-png.flaticon.com/512/3050/3050158.png',
    isPremium: false,
    tags: ['cake', 'wedding', 'dessert'],
    width: 50,
    height: 60
  },
  {
    name: 'Champagne',
    category: 'icons',
    imageUrl: 'https://cdn-icons-png.flaticon.com/512/924/924514.png',
    isPremium: false,
    tags: ['champagne', 'celebration', 'drink'],
    width: 40,
    height: 60
  },
  {
    name: 'Wedding Bells',
    category: 'icons',
    imageUrl: 'https://cdn-icons-png.flaticon.com/512/2917/2917710.png',
    isPremium: true,
    tags: ['bells', 'wedding', 'ceremony'],
    width: 50,
    height: 50
  },
  {
    name: 'Love Letter',
    category: 'icons',
    imageUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
    isPremium: true,
    tags: ['letter', 'love', 'message'],
    width: 60,
    height: 50
  }
];

const seedStickers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');
    
    await Sticker.deleteMany({});
    console.log('🗑️  Cleared old stickers');
    
    await Sticker.insertMany(stickers);
    console.log('✅ Added sample stickers');
    
    console.log(`📦 Total stickers: ${stickers.length}`);
    
    mongoose.connection.close();
  } catch (error) {
    console.error('❌ Error seeding stickers:', error);
    process.exit(1);
  }
};

seedStickers();