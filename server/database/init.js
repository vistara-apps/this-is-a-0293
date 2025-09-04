import sqlite3 from 'sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const DB_PATH = join(__dirname, '..', 'data', 'adremix.db');

// Ensure data directory exists
const dataDir = dirname(DB_PATH);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize database connection
export const db = new sqlite3.Database(DB_PATH);

// Enable foreign keys
db.run('PRAGMA foreign_keys = ON');

// Database schema
const schema = `
  -- Users table
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    wallet_address TEXT UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  -- Social accounts table
  CREATE TABLE IF NOT EXISTS social_accounts (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    platform TEXT NOT NULL,
    account_id TEXT NOT NULL,
    username TEXT NOT NULL,
    access_token TEXT,
    refresh_token TEXT,
    profile_picture TEXT,
    connected_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    UNIQUE(user_id, platform)
  );

  -- Ad sets table
  CREATE TABLE IF NOT EXISTS ad_sets (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    name TEXT NOT NULL,
    original_image_url TEXT,
    platform_targets TEXT, -- JSON array of platforms
    status TEXT DEFAULT 'draft',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
  );

  -- Ad creatives table
  CREATE TABLE IF NOT EXISTS ad_creatives (
    id TEXT PRIMARY KEY,
    ad_set_id TEXT NOT NULL,
    platform TEXT NOT NULL,
    creative_type TEXT NOT NULL, -- 'image', 'video', 'text'
    creative_url TEXT,
    ad_copy TEXT,
    format_specs TEXT, -- JSON object with format specifications
    platform_features TEXT, -- JSON array of platform-specific features
    post_status TEXT DEFAULT 'pending', -- 'pending', 'posted', 'failed'
    post_id TEXT, -- Social media post ID
    post_url TEXT, -- Social media post URL
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ad_set_id) REFERENCES ad_sets (id) ON DELETE CASCADE
  );

  -- Performance metrics table
  CREATE TABLE IF NOT EXISTS performance_metrics (
    id TEXT PRIMARY KEY,
    ad_creative_id TEXT NOT NULL,
    platform TEXT NOT NULL,
    impressions INTEGER DEFAULT 0,
    reach INTEGER DEFAULT 0,
    likes INTEGER DEFAULT 0,
    comments INTEGER DEFAULT 0,
    shares INTEGER DEFAULT 0,
    saves INTEGER DEFAULT 0,
    clicks INTEGER DEFAULT 0,
    video_views INTEGER DEFAULT 0,
    profile_views INTEGER DEFAULT 0,
    cost_per_engagement REAL DEFAULT 0,
    engagement_rate REAL DEFAULT 0,
    recorded_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ad_creative_id) REFERENCES ad_creatives (id) ON DELETE CASCADE
  );

  -- Payments table
  CREATE TABLE IF NOT EXISTS payments (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    amount REAL NOT NULL,
    currency TEXT DEFAULT 'USD',
    payment_method TEXT, -- 'stripe', 'crypto', etc.
    payment_intent_id TEXT,
    status TEXT DEFAULT 'pending', -- 'pending', 'completed', 'failed', 'refunded'
    metadata TEXT, -- JSON object for additional data
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
  );

  -- Files table
  CREATE TABLE IF NOT EXISTS files (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    filename TEXT NOT NULL,
    original_name TEXT NOT NULL,
    mime_type TEXT NOT NULL,
    file_size INTEGER NOT NULL,
    file_path TEXT NOT NULL,
    file_url TEXT NOT NULL,
    metadata TEXT, -- JSON object for additional file metadata
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
  );

  -- Analytics cache table
  CREATE TABLE IF NOT EXISTS analytics_cache (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    cache_key TEXT NOT NULL,
    data TEXT NOT NULL, -- JSON data
    expires_at DATETIME NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    UNIQUE(user_id, cache_key)
  );

  -- Indexes for better performance
  CREATE INDEX IF NOT EXISTS idx_users_email ON users (email);
  CREATE INDEX IF NOT EXISTS idx_users_wallet ON users (wallet_address);
  CREATE INDEX IF NOT EXISTS idx_social_accounts_user ON social_accounts (user_id);
  CREATE INDEX IF NOT EXISTS idx_social_accounts_platform ON social_accounts (platform);
  CREATE INDEX IF NOT EXISTS idx_ad_sets_user ON ad_sets (user_id);
  CREATE INDEX IF NOT EXISTS idx_ad_sets_status ON ad_sets (status);
  CREATE INDEX IF NOT EXISTS idx_ad_creatives_ad_set ON ad_creatives (ad_set_id);
  CREATE INDEX IF NOT EXISTS idx_ad_creatives_platform ON ad_creatives (platform);
  CREATE INDEX IF NOT EXISTS idx_ad_creatives_status ON ad_creatives (post_status);
  CREATE INDEX IF NOT EXISTS idx_performance_metrics_creative ON performance_metrics (ad_creative_id);
  CREATE INDEX IF NOT EXISTS idx_performance_metrics_platform ON performance_metrics (platform);
  CREATE INDEX IF NOT EXISTS idx_performance_metrics_date ON performance_metrics (recorded_at);
  CREATE INDEX IF NOT EXISTS idx_payments_user ON payments (user_id);
  CREATE INDEX IF NOT EXISTS idx_payments_status ON payments (status);
  CREATE INDEX IF NOT EXISTS idx_files_user ON files (user_id);
  CREATE INDEX IF NOT EXISTS idx_analytics_cache_user ON analytics_cache (user_id);
  CREATE INDEX IF NOT EXISTS idx_analytics_cache_expires ON analytics_cache (expires_at);
`;

export async function initializeDatabase() {
  return new Promise((resolve, reject) => {
    console.log('🗄️  Initializing database...');
    
    // Execute schema
    db.exec(schema, (err) => {
      if (err) {
        console.error('❌ Database initialization failed:', err);
        reject(err);
        return;
      }
      
      console.log('✅ Database initialized successfully');
      console.log(`📍 Database location: ${DB_PATH}`);
      
      // Log table counts for debugging
      const tables = ['users', 'social_accounts', 'ad_sets', 'ad_creatives', 'performance_metrics', 'payments', 'files'];
      let completed = 0;
      
      tables.forEach(table => {
        db.get(`SELECT COUNT(*) as count FROM ${table}`, (err, row) => {
          if (!err && row) {
            console.log(`📊 ${table}: ${row.count} records`);
          }
          completed++;
          if (completed === tables.length) {
            resolve();
          }
        });
      });
    });
  });
}

// Utility functions for database operations
export const dbUtils = {
  // Get user by ID
  getUserById: (id, callback) => {
    db.get('SELECT * FROM users WHERE id = ?', [id], callback);
  },
  
  // Get user by email
  getUserByEmail: (email, callback) => {
    db.get('SELECT * FROM users WHERE email = ?', [email], callback);
  },
  
  // Get user by wallet address
  getUserByWallet: (walletAddress, callback) => {
    db.get('SELECT * FROM users WHERE wallet_address = ?', [walletAddress], callback);
  },
  
  // Create user
  createUser: (id, email, walletAddress, callback) => {
    db.run('INSERT INTO users (id, email, wallet_address) VALUES (?, ?, ?)', 
           [id, email, walletAddress], callback);
  },
  
  // Get social accounts for user
  getSocialAccounts: (userId, callback) => {
    db.all('SELECT * FROM social_accounts WHERE user_id = ?', [userId], callback);
  },
  
  // Get ad sets for user
  getUserAdSets: (userId, callback) => {
    db.all('SELECT * FROM ad_sets WHERE user_id = ? ORDER BY created_at DESC', [userId], callback);
  },
  
  // Get ad creatives for ad set
  getAdSetCreatives: (adSetId, callback) => {
    db.all('SELECT * FROM ad_creatives WHERE ad_set_id = ? ORDER BY created_at DESC', [adSetId], callback);
  },
  
  // Get performance metrics for creative
  getCreativeMetrics: (adCreativeId, callback) => {
    db.get(`SELECT * FROM performance_metrics 
            WHERE ad_creative_id = ? 
            ORDER BY recorded_at DESC 
            LIMIT 1`, [adCreativeId], callback);
  },
  
  // Clean expired analytics cache
  cleanExpiredCache: (callback) => {
    db.run('DELETE FROM analytics_cache WHERE expires_at < datetime("now")', callback);
  },
};

// Cleanup function
export function closeDatabase() {
  db.close();
  console.log('🔒 Database connection closed');
}

// Handle process termination
process.on('exit', closeDatabase);
process.on('SIGINT', closeDatabase);
process.on('SIGTERM', closeDatabase);
