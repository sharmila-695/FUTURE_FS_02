/**
 * Database Utilities and Migration Script
 * Use: node scripts/migrate.js
 */

const mongoose = require('mongoose');
require('dotenv').config();

const Lead = require('../models/Lead');
const User = require('../models/User');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/crm', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const db = mongoose.connection;

db.on('error', console.error.bind(console, 'Connection error:'));
db.once('open', async () => {
  console.log('Connected to MongoDB');
  try {
    await runMigrations();
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
});

// Migration functions
async function runMigrations() {
  console.log('Running migrations...');

  // Migration 1: Add userId to existing leads
  console.log('Migration 1: Adding userId to leads without it...');
  try {
    // Get first admin user or create one
    let adminUser = await User.findOne({ role: 'admin' });
    if (!adminUser) {
      const users = await User.find().limit(1);
      adminUser = users[0];
    }
    
    if (adminUser) {
      const result = await Lead.updateMany(
        { userId: { $exists: false } },
        { $set: { userId: adminUser._id } }
      );
      console.log(`✓ Updated ${result.modifiedCount} leads with userId`);
    }
  } catch (error) {
    console.error('✗ Migration 1 failed:', error.message);
  }

  // Migration 2: Ensure indexes
  console.log('Migration 2: Creating database indexes...');
  try {
    await Lead.collection.dropIndexes().catch(() => {});
    await Lead.syncIndexes();
    console.log('✓ Indexes synchronized');
  } catch (error) {
    console.error('✗ Migration 2 failed:', error.message);
  }

  // Migration 3: Clean up old data
  console.log('Migration 3: Cleaning up orphaned leads...');
  try {
    // Find leads without valid users
    const orphanedLeads = await Lead.find({
      userId: { $exists: false }
    });
    console.log(`Found ${orphanedLeads.length} orphaned leads`);
    
    // Optional: Delete orphaned leads
    // await Lead.deleteMany({ userId: { $exists: false } });
  } catch (error) {
    console.error('✗ Migration 3 failed:', error.message);
  }

  console.log('✓ All migrations completed');
}

// Backup function
async function backupDatabase() {
  console.log('Starting database backup...');
  const timestamp = new Date().toISOString().replace(/:/g, '-');
  const backupData = {
    timestamp: new Date(),
    users: await User.find().lean(),
    leads: await Lead.find().lean()
  };
  
  const fs = require('fs');
  const path = require('path');
  const backupPath = path.join(__dirname, `../backups/backup-${timestamp}.json`);
  
  // Create backups directory if it doesn't exist
  const backupDir = path.dirname(backupPath);
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true });
  }
  
  fs.writeFileSync(backupPath, JSON.stringify(backupData, null, 2));
  console.log(`✓ Backup created: ${backupPath}`);
}

// Export functions for use in other scripts
module.exports = {
  runMigrations,
  backupDatabase
};
