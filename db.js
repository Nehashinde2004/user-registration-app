const { DatabaseSync } = require('node:sqlite');

const db = new DatabaseSync('users.db');

db.exec(`CREATE TABLE IF NOT EXISTS users (
  username TEXT PRIMARY KEY,
  password TEXT NOT NULL,
  firstName TEXT, lastName TEXT, dob TEXT, phone TEXT,
  address1 TEXT, address2 TEXT, postalCode TEXT
)`);

module.exports = db;