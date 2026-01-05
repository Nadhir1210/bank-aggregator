import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from '../models/User.js';
import BankConnection from '../models/BankConnection.js';
import Account from '../models/Account.js';
import Category from '../models/Category.js';
import Transaction from '../models/Transaction.js';

dotenv.config();

const MONGODB_URI =
  process.env.MONGODB_URI ||
  process.env.MONGO_URI ||
  process.env.DATABASE_URL ||
  'mongodb://127.0.0.1:27017/bank-aggregator';

// Seed data
const users = [
  {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    password: 'Password123!',
    phone: '+216 98 123 456',
    avatar: 'https://i.pravatar.cc/150?img=1'
  },
  {
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane@example.com',
    password: 'Password123!',
    phone: '+216 98 789 012',
    avatar: 'https://i.pravatar.cc/150?img=2'
  },
  {
    firstName: 'Ahmed',
    lastName: 'Ben Ali',
    email: 'ahmed@example.com',
    password: 'Password123!',
    phone: '+216 98 345 678',
    avatar: 'https://i.pravatar.cc/150?img=3'
  }
];

const bankNames = ['BNA', 'ATB', 'BIAT', 'Amen Bank', 'UIB'];

const categories = [
  { name: 'Alimentation', icon: 'utensils', color: '#e74c3c', isDefault: true },
  { name: 'Transport', icon: 'car', color: '#f39c12', isDefault: true },
  { name: 'Logement', icon: 'home', color: '#9b59b6', isDefault: true },
  { name: 'Santé', icon: 'heart', color: '#1abc9c', isDefault: true },
  { name: 'Divertissement', icon: 'film', color: '#3498db', isDefault: true },
  { name: 'Revenu', icon: 'coins', color: '#27ae60', isDefault: true },
  { name: 'Autres', icon: 'tag', color: '#95a5a6', isDefault: true },
  { name: 'Vêtements', icon: 'shopping-bag', color: '#e91e63', isDefault: false },
  { name: 'Éducation', icon: 'book', color: '#673ab7', isDefault: false },
  { name: 'Utilities', icon: 'lightbulb', color: '#ff9800', isDefault: false }
];

const descriptions = [
  'Supermarché Carrefour',
  'Restaurant Pizza Hut',
  'Pharmacie Centrale',
  'Cinéma Coliseum',
  'Station essence Total',
  'Électricité et eau',
  'Internet Oredoo',
  'Salle de gym Premium',
  'Achat vêtements',
  'Coiffure',
  'Dentiste Dr. Hassan',
  'Paiement loyer',
  'Cours de langue',
  'Assurance voiture',
  'Facture téléphone'
];

async function seedDatabase() {
  try {
    console.log('🔗 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await User.deleteMany({});
    await BankConnection.deleteMany({});
    await Account.deleteMany({});
    await Category.deleteMany({});
    await Transaction.deleteMany({});
    console.log('✅ Database cleared');

    // Create users
    console.log('👥 Creating users...');
    const createdUsers = [];
    for (const userData of users) {
      const user = new User({
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        password: userData.password,  // Let the model's pre-save hook hash it
        phone: userData.phone,
        avatar: userData.avatar
      });
      
      await user.save();
      createdUsers.push(user);
      console.log(`  ✅ Created user: ${user.firstName} ${user.lastName}`);
    }

    // For each user, create banks, accounts, categories and transactions
    for (const user of createdUsers) {
      console.log(`\n📊 Creating data for ${user.firstName} ${user.lastName}...`);

      // Create 2-3 bank connections per user
      const numBanks = Math.floor(Math.random() * 2) + 2;
      const userBanks = [];
      
      for (let i = 0; i < numBanks; i++) {
        const bankName = bankNames[i % bankNames.length];
        const bank = new BankConnection({
          userId: user._id,
          bankName: bankName,
          institutionId: `inst_${i + 1}`,
          isConnected: true,
          accessToken: `token_${Math.random().toString(36).substr(2, 9)}`,
          expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
        });
        
        await bank.save();
        userBanks.push(bank);
        console.log(`  ✅ Created bank: ${bankName}`);
      }

      // Create 2-4 accounts per bank
      const userAccounts = [];
      for (const bank of userBanks) {
        const numAccounts = Math.floor(Math.random() * 3) + 2;
        const accountTypes = ['checking', 'savings', 'credit', 'investment', 'cryptocurrency'];
        
        for (let i = 0; i < numAccounts; i++) {
          const account = new Account({
            userId: user._id,
            bankConnectionId: bank._id,
            accountName: ['Main', 'Secondary', 'Savings', 'Business'][i] || `Account ${i + 1}`,
            accountNumber: `ACC_${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
            accountType: accountTypes[i % accountTypes.length],
            currency: 'TND',
            balance: Math.floor(Math.random() * 50000) + 1000,
            availableBalance: Math.floor(Math.random() * 50000) + 500,
            isActive: true
          });
          
          await account.save();
          userAccounts.push(account);
          console.log(`  ✅ Created account: ${account.accountName} (${account.currency})`);
        }
      }

      // Create categories for user
      console.log(`  📁 Creating categories...`);
      const userCategories = [];
      for (const cat of categories) {
        const category = new Category({
          userId: user._id,
          name: cat.name,
          icon: cat.icon,
          color: cat.color,
          isDefault: cat.isDefault
        });
        
        await category.save();
        userCategories.push(category);
      }
      console.log(`  ✅ Created ${userCategories.length} categories`);

      // Create 20-40 transactions per account
      console.log(`  💳 Creating transactions...`);
      let transactionCount = 0;
      
      for (const account of userAccounts) {
        const numTransactions = Math.floor(Math.random() * 20) + 20;
        
        for (let i = 0; i < numTransactions; i++) {
          const isDebit = Math.random() > 0.4;
          const amount = Math.floor(Math.random() * 500) + 10;
          const daysAgo = Math.floor(Math.random() * 90);
          const transactionDate = new Date();
          transactionDate.setDate(transactionDate.getDate() - daysAgo);
          
          const transaction = new Transaction({
            userId: user._id,
            accountId: account._id,
            type: isDebit ? 'debit' : 'credit',
            amount: amount,
            currency: account.currency,
            description: descriptions[Math.floor(Math.random() * descriptions.length)],
            reference: `TXN_${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
            date: transactionDate,
            status: 'completed',
            categories: [userCategories[Math.floor(Math.random() * userCategories.length)]._id]
          });
          
          await transaction.save();
          transactionCount++;
        }
      }
      
      console.log(`  ✅ Created ${transactionCount} transactions`);
    }

    console.log('\n✨ Database seeding completed successfully!');
    console.log('\n📝 Test Accounts:');
    createdUsers.forEach(user => {
      console.log(`  📧 ${user.email} | Password: Password123!`);
    });

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('\n🔌 Database connection closed');
  }
}

// Run seeding
seedDatabase();
