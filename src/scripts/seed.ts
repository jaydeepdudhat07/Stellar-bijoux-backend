import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Admin from '../models/Admin';
import Category from '../models/Category';
import Subcategory from '../models/Subcategory';
import Stone from '../models/Stone';
import Product from '../models/Product';
import Setting from '../models/Setting';

// Load environment variables
dotenv.config();

const seedData = async (): Promise<void> => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGO_URI as string);
    console.log('✅ MongoDB Connected\n');
    // Clear existing data (optional - comment out if you want to keep existing data)
    console.log('🗑️  Clearing existing data...');
    await Admin.deleteMany({});
    await Category.deleteMany({});
    await Subcategory.deleteMany({});
    await Stone.deleteMany({});
    await Product.deleteMany({});
    await Setting.deleteMany({});

    // 1. Create Admin User
    console.log('👤 Creating admin user...');
    const admin = await Admin.create({
      username: 'admin',
      email: 'admin@jewelry.com',
      password: 'admin123', // Will be hashed automatically
      role: 'admin'
    });
    console.log(`✅ Admin created: ${admin.username}`);

    // 2. Create Categories
    console.log('📦 Creating categories...');
    const categoriesData = [
      { name: 'Rings', slug: 'rings', description: 'Exquisite rings for every occasion' },
      { name: 'Bracelets', slug: 'bracelets', description: 'Elegant bracelets to adorn your wrist' },
      { name: 'Bangles', slug: 'bangles', description: 'Traditional and modern bangles' },
      { name: 'Necklaces', slug: 'necklaces', description: 'Stunning necklaces and chains' },
      { name: 'Chains', slug: 'chains', description: 'Beautiful gold chains' },
      { name: 'Earrings', slug: 'earrings', description: 'Elegant earrings collection' },
      { name: 'Pendants', slug: 'pendants', description: 'Beautiful pendants and lockets' },
      { name: 'Mangalsutra', slug: 'mangalsutra', description: 'Traditional mangalsutra designs' }
    ];

    const categories = await Category.insertMany(categoriesData);
    console.log(`✅ Created ${categories.length} categories`);

    // 3. Create Subcategories
    console.log('📋 Creating subcategories...');
    const subcategoriesData = [
      // Rings subcategories
      { name: 'Engagement Rings', slug: 'engagement-rings', category: categories[0]._id },
      { name: 'Wedding Rings', slug: 'wedding-rings', category: categories[0]._id },
      { name: 'Fashion Rings', slug: 'fashion-rings', category: categories[0]._id },
      { name: 'Cocktail Rings', slug: 'cocktail-rings', category: categories[0]._id },
      
      // Bracelets subcategories
      { name: 'Tennis Bracelets', slug: 'tennis-bracelets', category: categories[1]._id },
      { name: 'Charm Bracelets', slug: 'charm-bracelets', category: categories[1]._id },
      { name: 'Cuff Bracelets', slug: 'cuff-bracelets', category: categories[1]._id },
      
      // Bangles subcategories
      { name: 'Traditional Bangles', slug: 'traditional-bangles', category: categories[2]._id },
      { name: 'Designer Bangles', slug: 'designer-bangles', category: categories[2]._id },
      
      // Necklaces subcategories
      { name: 'Choker Necklaces', slug: 'choker-necklaces', category: categories[3]._id },
      { name: 'Statement Necklaces', slug: 'statement-necklaces', category: categories[3]._id },
      { name: 'Layered Necklaces', slug: 'layered-necklaces', category: categories[3]._id },
      
      // Chains subcategories
      { name: 'Cable Chains', slug: 'cable-chains', category: categories[4]._id },
      { name: 'Rope Chains', slug: 'rope-chains', category: categories[4]._id },
      { name: 'Box Chains', slug: 'box-chains', category: categories[4]._id },
      
      // Earrings subcategories
      { name: 'Stud Earrings', slug: 'stud-earrings', category: categories[5]._id },
      { name: 'Hoop Earrings', slug: 'hoop-earrings', category: categories[5]._id },
      { name: 'Drop Earrings', slug: 'drop-earrings', category: categories[5]._id },
      
      // Pendants subcategories
      { name: 'Heart Pendants', slug: 'heart-pendants', category: categories[6]._id },
      { name: 'Cross Pendants', slug: 'cross-pendants', category: categories[6]._id },
      { name: 'Custom Pendants', slug: 'custom-pendants', category: categories[6]._id },
      
      // Mangalsutra subcategories
      { name: 'Traditional Mangalsutra', slug: 'traditional-mangalsutra', category: categories[7]._id },
      { name: 'Modern Mangalsutra', slug: 'modern-mangalsutra', category: categories[7]._id }
    ];

    const subcategories = await Subcategory.insertMany(subcategoriesData);
    console.log(`✅ Created ${subcategories.length} subcategories`);

    // 4. Create Stones
    console.log('💎 Creating stones...');
    const stonesData = [
      { name: 'Diamonds', description: 'Premium quality diamonds' },
      { name: 'Ruby', description: 'Beautiful red rubies' },
      { name: 'Emerald', description: 'Stunning green emeralds' },
      { name: 'Sapphire', description: 'Elegant blue sapphires' },
      { name: 'Pearl', description: 'Classic pearls' }
    ];

    const stones = await Stone.insertMany(stonesData);
    console.log(`✅ Created ${stones.length} stone types`);

    // 5. Create Sample Products
    console.log('✨ Creating sample products...');
    const productsData = [
      {
        title: 'Classic Gold Engagement Ring',
        slug: 'classic-gold-engagement-ring',
        category: categories[0]._id,
        subcategory: subcategories[0]._id,
        colors: ['Yellow', 'White'],
        carat: '18k',
        stones: [stones[0]._id],
        price: 50000,
        description: 'A beautiful classic engagement ring with diamond, perfect for your special moment.',
        photos: [],
        isActive: true,
        isFeatured: true
      },
      {
        title: 'Elegant Tennis Bracelet',
        slug: 'elegant-tennis-bracelet',
        category: categories[1]._id,
        subcategory: subcategories[4]._id,
        colors: ['White', 'Rose'],
        carat: '22k',
        stones: [stones[0]._id],
        price: 75000,
        description: 'Stunning tennis bracelet with diamonds, a timeless piece of jewelry.',
        photos: [],
        isActive: true,
        isFeatured: true
      },
      {
        title: 'Traditional Gold Bangles Set',
        slug: 'traditional-gold-bangles-set',
        category: categories[2]._id,
        subcategory: subcategories[7]._id,
        colors: ['Yellow'],
        carat: '22k',
        stones: [],
        price: 60000,
        description: 'Set of traditional gold bangles, perfect for weddings and festivals.',
        photos: [],
        isActive: true,
        isFeatured: false
      },
      {
        title: 'Diamond Stud Earrings',
        slug: 'diamond-stud-earrings',
        category: categories[5]._id,
        subcategory: subcategories[15]._id,
        colors: ['White', 'Yellow'],
        carat: '18k',
        stones: [stones[0]._id],
        price: 35000,
        description: 'Elegant diamond stud earrings, a must-have in every jewelry collection.',
        photos: [],
        isActive: true,
        isFeatured: true
      },
      {
        title: 'Gold Chain Necklace',
        slug: 'gold-chain-necklace',
        category: categories[3]._id,
        subcategory: subcategories[10]._id,
        colors: ['Yellow'],
        carat: '22k',
        stones: [],
        price: 45000,
        description: 'Beautiful gold chain necklace, versatile and elegant.',
        photos: [],
        isActive: true,
        isFeatured: false
      }
    ];

    const products = await Product.insertMany(productsData);
    console.log(`✅ Created ${products.length} sample products`);

    // 6. Create Settings
    console.log('⚙️  Creating settings...');
    const settingsData = [
      {
        key: 'whatsapp',
        value: '919876543210',
        description: 'WhatsApp contact number for customer inquiries'
      },
      {
        key: 'store_name',
        value: 'Stellar Bijoux',
        description: 'Store name'
      },
      {
        key: 'store_email',
        value: 'info@stellarbijoux.com',
        description: 'Store contact email'
      }
    ];

    const settings = await Setting.insertMany(settingsData);
    console.log(`✅ Created ${settings.length} settings`);

    console.log('\n🎉 Seed data created successfully!');
    console.log('\n📝 Login Credentials:');
    console.log('   Username: admin');
    console.log('   Password: admin123');
    console.log('\n⚠️  Please change the admin password after first login!\n');

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

// Run seed function
seedData();

