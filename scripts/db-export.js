const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const dbPath = path.join(__dirname, '..', 'data', 'rameshwar.db');
const outPath = path.join(__dirname, '..', 'data', 'rameshwar_backup.sql');

const db = new DatabaseSync(dbPath);
const tables = ['projects', 'products', 'social_events', 'reviews', 'faqs', 'inquiries', 'settings'];

function sqlEscape(val) {
  if (val === null || val === undefined) return 'NULL';
  if (typeof val === 'number') return String(val);
  return `'${String(val).replace(/'/g, "''")}'`;
}

let sql = `-- Shree Rameshwar Krupa Database Backup\n-- Generated: ${new Date().toISOString()}\n\n`;

for (const tbl of tables) {
  const schema = db.prepare("SELECT sql FROM sqlite_master WHERE type='table' AND name=?").get(tbl);
  if (schema && schema.sql) {
    sql += `DROP TABLE IF EXISTS ${tbl};\n${schema.sql};\n`;
  }
  const rows = db.prepare(`SELECT * FROM ${tbl}`).all();
  for (const row of rows) {
    const cols = Object.keys(row).join(', ');
    const vals = Object.values(row).map(sqlEscape).join(', ');
    sql += `INSERT INTO ${tbl} (${cols}) VALUES (${vals});\n`;
  }
  sql += '\n';
}

fs.writeFileSync(outPath, sql, 'utf8');
console.log(`Database exported successfully to ${outPath}`);
