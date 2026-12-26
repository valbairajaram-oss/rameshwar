const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const sqlFile = process.argv[2] || path.join(__dirname, '..', 'data', 'rameshwar_backup.sql');
const dbPath = path.join(__dirname, '..', 'data', 'rameshwar.db');

if (!fs.existsSync(sqlFile)) {
  console.error('SQL file not found:', sqlFile);
  process.exit(1);
}

const sql = fs.readFileSync(sqlFile, 'utf8');
const db = new DatabaseSync(dbPath);
db.exec(sql);
console.log(`Database imported successfully from ${sqlFile} into ${dbPath}`);
