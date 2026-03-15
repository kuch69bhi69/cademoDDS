// Database setup using better-sqlite3
// This module initializes SQLite and provides helper functions for lead management

import Database from 'better-sqlite3';
import path from 'path';

let db;

function getDb() {
  if (!db) {
    const dbPath = path.join(process.cwd(), 'data', 'leads.db');
    // Ensure data directory exists
    const fs = require('fs');
    const dir = path.dirname(dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    db = new Database(dbPath);
    db.pragma('journal_mode = WAL');

    // Create leads table if not exists
    db.exec(`
      CREATE TABLE IF NOT EXISTS leads (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        phone TEXT,
        email TEXT,
        service TEXT,
        message TEXT,
        status TEXT DEFAULT 'new',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
  }
  return db;
}

// Insert a new lead
export function createLead({ name, phone, email, service, message }) {
  const database = getDb();
  const stmt = database.prepare(
    'INSERT INTO leads (name, phone, email, service, message) VALUES (?, ?, ?, ?, ?)'
  );
  const result = stmt.run(name, phone || '', email || '', service || '', message || '');
  return result.lastInsertRowid;
}

// Get all leads ordered by newest first
export function getAllLeads() {
  const database = getDb();
  const stmt = database.prepare('SELECT * FROM leads ORDER BY created_at DESC');
  return stmt.all();
}

// Update lead status
export function updateLeadStatus(id, status) {
  const database = getDb();
  const stmt = database.prepare('UPDATE leads SET status = ? WHERE id = ?');
  return stmt.run(status, id);
}

// Seed demo data
export function seedDemoData() {
  const database = getDb();
  const count = database.prepare('SELECT COUNT(*) as count FROM leads').get();
  if (count.count === 0) {
    const demoLeads = [
      {
        name: 'Raj Patel',
        phone: '+91 98765 43210',
        email: 'raj.patel@example.com',
        service: 'GST Registration & Filing',
        message: 'I run a small textile business in Ahmedabad and need help with GST registration and monthly filing. Annual turnover is approximately 80 lakhs.',
        status: 'new',
      },
      {
        name: 'Neha Shah',
        phone: '+91 87654 32109',
        email: 'neha.shah@example.com',
        service: 'Income Tax Filing',
        message: 'I need to file my income tax returns for AY 2025-26. I have salary income and some capital gains from mutual funds.',
        status: 'contacted',
      },
      {
        name: 'Vikram Mehta',
        phone: '+91 76543 21098',
        email: 'vikram.mehta@example.com',
        service: 'Statutory Audit',
        message: 'Our company requires a statutory audit for FY 2024-25. We are a private limited company in the pharmaceutical sector.',
        status: 'new',
      },
      {
        name: 'Priya Desai',
        phone: '+91 65432 10987',
        email: 'priya.desai@example.com',
        service: 'Company Compliance',
        message: 'We recently incorporated a private limited company and need assistance with all annual compliance requirements including ROC filings.',
        status: 'new',
      },
      {
        name: 'Amit Joshi',
        phone: '+91 54321 09876',
        email: 'amit.joshi@example.com',
        service: 'Financial Advisory',
        message: 'Looking for financial advisory services for business expansion. Planning to set up a manufacturing unit in GIDC.',
        status: 'contacted',
      },
    ];

    const stmt = database.prepare(
      'INSERT INTO leads (name, phone, email, service, message, status) VALUES (?, ?, ?, ?, ?, ?)'
    );

    const insertMany = database.transaction((leads) => {
      for (const lead of leads) {
        stmt.run(lead.name, lead.phone, lead.email, lead.service, lead.message, lead.status);
      }
    });

    insertMany(demoLeads);
    return demoLeads.length;
  }
  return 0;
}
