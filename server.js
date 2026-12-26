const express = require('express');
const path = require('path');
const fs = require('fs');

// Load .env file if present (1-domain, 1-setup)
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) {
      process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
    }
  }
}

const multer = require('multer');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { db, initDatabase } = require('./src/db/database');

initDatabase();

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'shree-rameshwar-krupa-since-1995-secret';

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Static assets & uploaded images (1-domain, 1-setup)
app.use(express.static(path.join(__dirname, 'public')));

// Multer storage for image uploads from Admin Panel
const uploadStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const folder = ['projects', 'products', 'social', 'office'].includes(req.query.folder)
      ? req.query.folder
      : 'projects';
    const dest = path.join(__dirname, 'public', 'uploads', folder);
    if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
    cb(null, dest);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname || '.jpg').toLowerCase() || '.jpg';
    const base = path.basename(file.originalname || 'img', ext)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .slice(0, 40);
    cb(null, `${Date.now()}-${base}${ext}`);
  }
});
const upload = multer({
  storage: uploadStorage,
  limits: { fileSize: 10 * 1024 * 1024 }
});

// Admin Auth Middleware
function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'અનધિકૃત પ્રવેશ. કૃપા કરીને લોગિન કરો.' });
  try {
    req.admin = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'સેશન સમાપ્ત થયું છે. ફરીથી લોગિન કરો.' });
  }
}

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || `item-${Date.now()}`;
}

function getSettingsObject() {
  const rows = db.prepare('SELECT key, value FROM settings').all();
  const obj = {};
  for (const r of rows) {
    if (r.key !== 'admin_password_hash') obj[r.key] = r.value;
  }
  return obj;
}

// ==================== PUBLIC APIs ====================

app.get('/api/home', (req, res) => {
  const projects = db.prepare('SELECT * FROM projects ORDER BY sort_order ASC, id DESC').all().map(p => ({
    ...p,
    amenities: JSON.parse(p.amenities || '[]'),
    contacts: JSON.parse(p.contacts || '[]'),
    gallery: JSON.parse(p.gallery || '[]')
  }));
  const products = db.prepare('SELECT * FROM products ORDER BY sort_order ASC, id DESC').all().map(pr => ({
    ...pr,
    gallery: JSON.parse(pr.gallery || '[]')
  }));
  const social = db.prepare('SELECT * FROM social_events ORDER BY sort_order ASC, id DESC').all();
  const reviews = db.prepare('SELECT * FROM reviews ORDER BY sort_order ASC, id DESC').all();
  const faqs = db.prepare('SELECT * FROM faqs ORDER BY sort_order ASC, id DESC').all();
  const settings = getSettingsObject();
  res.json({ projects, products, social, reviews, faqs, settings });
});

app.get('/api/projects', (req, res) => {
  const rows = db.prepare('SELECT * FROM projects ORDER BY sort_order ASC, id DESC').all().map(p => ({
    ...p,
    amenities: JSON.parse(p.amenities || '[]'),
    contacts: JSON.parse(p.contacts || '[]'),
    gallery: JSON.parse(p.gallery || '[]')
  }));
  res.json(rows);
});

app.get('/api/projects/:slug', (req, res) => {
  const p = db.prepare('SELECT * FROM projects WHERE slug = ? OR id = ?').get(req.params.slug, req.params.slug);
  if (!p) return res.status(404).json({ error: 'પ્રોજેક્ટ મળ્યો નથી' });
  res.json({
    ...p,
    amenities: JSON.parse(p.amenities || '[]'),
    contacts: JSON.parse(p.contacts || '[]'),
    gallery: JSON.parse(p.gallery || '[]')
  });
});

app.get('/api/products', (req, res) => {
  const rows = db.prepare('SELECT * FROM products ORDER BY sort_order ASC, id DESC').all().map(pr => ({
    ...pr,
    gallery: JSON.parse(pr.gallery || '[]')
  }));
  res.json(rows);
});

app.get('/api/products/:id', (req, res) => {
  const pr = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
  if (!pr) return res.status(404).json({ error: 'પ્રોડક્ટ મળી નથી' });
  res.json({ ...pr, gallery: JSON.parse(pr.gallery || '[]') });
});

app.get('/api/social', (req, res) => {
  res.json(db.prepare('SELECT * FROM social_events ORDER BY sort_order ASC, id DESC').all());
});

app.get('/api/reviews', (req, res) => {
  res.json(db.prepare('SELECT * FROM reviews ORDER BY sort_order ASC, id DESC').all());
});

app.get('/api/faqs', (req, res) => {
  res.json(db.prepare('SELECT * FROM faqs ORDER BY sort_order ASC, id DESC').all());
});

app.get('/api/settings', (req, res) => {
  res.json(getSettingsObject());
});

app.post('/api/inquiries', (req, res) => {
  const { type, name, phone, email, project_or_subject, message } = req.body;
  if (!name || !phone) {
    return res.status(400).json({ error: 'નામ અને મોબાઇલ નંબર ફરજિયાત છે.' });
  }
  const info = db.prepare(`
    INSERT INTO inquiries (type, name, phone, email, project_or_subject, message)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(type || 'સામાન્ય પૂછપરછ', name, phone, email || '', project_or_subject || '', message || '');
  res.status(201).json({ success: true, id: info.lastInsertRowid, message: 'તમારી પૂછપરછ સફળતાપૂર્વક મોકલાઈ ગઈ છે. અમારી ટીમ ટૂંક સમયમાં સંપર્ક કરશે.' });
});

// ==================== ADMIN AUTH & UPLOAD ====================

app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;
  const userRow = db.prepare("SELECT value FROM settings WHERE key = 'admin_username'").get();
  const passRow = db.prepare("SELECT value FROM settings WHERE key = 'admin_password_hash'").get();
  if (!userRow || !passRow || username !== userRow.value || !bcrypt.compareSync(password || '', passRow.value)) {
    return res.status(401).json({ error: 'યુઝરનેમ અથવા પાસવર્ડ ખોટો છે.' });
  }
  const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '24h' });
  res.json({ token, username });
});

app.post('/api/upload', requireAdmin, upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'ફોટો અપલોડ થયો નથી.' });
  const folder = ['projects', 'products', 'social', 'office'].includes(req.query.folder)
    ? req.query.folder
    : 'projects';
  res.json({ url: `/uploads/${folder}/${req.file.filename}` });
});

app.post('/api/upload-multiple', requireAdmin, upload.array('images', 15), (req, res) => {
  if (!req.files || req.files.length === 0) return res.status(400).json({ error: 'ફોટા અપલોડ થયા નથી.' });
  const folder = ['projects', 'products', 'social', 'office'].includes(req.query.folder)
    ? req.query.folder
    : 'projects';
  res.json({ urls: req.files.map(f => `/uploads/${folder}/${f.filename}`) });
});

// ==================== ADMIN CRUD: PROJECTS ====================

app.post('/api/projects', requireAdmin, (req, res) => {
  const b = req.body;
  const slug = b.slug ? slugify(b.slug) : slugify(b.title_en || b.title);
  const info = db.prepare(`
    INSERT INTO projects (slug, title, title_en, category, status, location, price_label, area_label, description, amenities, contacts, image, thumbnail, gallery, is_featured, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    slug, b.title, b.title_en || '', b.category || 'કોમર્શિયલ', b.status || 'બુકિંગ ચાલુ',
    b.location || 'જામનગર', b.price_label || '', b.area_label || '', b.description || '',
    JSON.stringify(Array.isArray(b.amenities) ? b.amenities : []),
    JSON.stringify(Array.isArray(b.contacts) ? b.contacts : []),
    b.image || '/uploads/projects/rameshwar-plaza-2.jpg',
    b.thumbnail || '',
    JSON.stringify(Array.isArray(b.gallery) ? b.gallery : [b.image || '/uploads/projects/rameshwar-plaza-2.jpg']),
    b.is_featured ? 1 : 0, Number(b.sort_order) || 0
  );
  res.status(201).json({ id: info.lastInsertRowid, slug });
});

app.put('/api/projects/:id', requireAdmin, (req, res) => {
  const b = req.body;
  db.prepare(`
    UPDATE projects SET
      title = ?, title_en = ?, category = ?, status = ?, location = ?,
      price_label = ?, area_label = ?, description = ?, amenities = ?,
      contacts = ?, image = ?, thumbnail = ?, gallery = ?, is_featured = ?, sort_order = ?
    WHERE id = ?
  `).run(
    b.title, b.title_en || '', b.category || 'કોમર્શિયલ', b.status || 'બુકિંગ ચાલુ',
    b.location || '', b.price_label || '', b.area_label || '', b.description || '',
    JSON.stringify(Array.isArray(b.amenities) ? b.amenities : []),
    JSON.stringify(Array.isArray(b.contacts) ? b.contacts : []),
    b.image || '/uploads/projects/rameshwar-plaza-2.jpg',
    b.thumbnail || '',
    JSON.stringify(Array.isArray(b.gallery) ? b.gallery : [b.image]),
    b.is_featured ? 1 : 0, Number(b.sort_order) || 0,
    req.params.id
  );
  res.json({ success: true });
});

app.delete('/api/projects/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM projects WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// ==================== ADMIN CRUD: PRODUCTS ====================

app.post('/api/products', requireAdmin, (req, res) => {
  const b = req.body;
  const mainImg = b.image || '/uploads/products/kota-stone.jpg';
  const gallery = Array.isArray(b.gallery) && b.gallery.length ? b.gallery : [mainImg];
  const info = db.prepare(`
    INSERT INTO products (name, name_en, category, size_thickness, finish, price_label, description, image, thumbnail, gallery, in_stock, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    b.name, b.name_en || '', b.category || 'કોટા સ્ટોન', b.size_thickness || '',
    b.finish || '', b.price_label || '', b.description || '',
    mainImg, b.thumbnail || '', JSON.stringify(gallery), b.in_stock ? 1 : 0, Number(b.sort_order) || 0
  );
  res.status(201).json({ id: info.lastInsertRowid });
});

app.put('/api/products/:id', requireAdmin, (req, res) => {
  const b = req.body;
  const mainImg = b.image || '/uploads/products/kota-stone.jpg';
  const gallery = Array.isArray(b.gallery) && b.gallery.length ? b.gallery : [mainImg];
  db.prepare(`
    UPDATE products SET
      name = ?, name_en = ?, category = ?, size_thickness = ?, finish = ?,
      price_label = ?, description = ?, image = ?, thumbnail = ?, gallery = ?, in_stock = ?, sort_order = ?
    WHERE id = ?
  `).run(
    b.name, b.name_en || '', b.category || 'કોટા સ્ટોન', b.size_thickness || '',
    b.finish || '', b.price_label || '', b.description || '',
    mainImg, b.thumbnail || '', JSON.stringify(gallery), b.in_stock ? 1 : 0, Number(b.sort_order) || 0,
    req.params.id
  );
  res.json({ success: true });
});

app.delete('/api/products/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM products WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// ==================== ADMIN CRUD: SOCIAL EVENTS ====================

app.post('/api/social', requireAdmin, (req, res) => {
  const b = req.body;
  const info = db.prepare(`
    INSERT INTO social_events (title, event_date, location, description, image, thumbnail, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(b.title, b.event_date || '', b.location || 'જામનગર', b.description || '', b.image || '/uploads/social/social-1.jpg', b.thumbnail || '', Number(b.sort_order) || 0);
  res.status(201).json({ id: info.lastInsertRowid });
});

app.put('/api/social/:id', requireAdmin, (req, res) => {
  const b = req.body;
  db.prepare(`
    UPDATE social_events SET title = ?, event_date = ?, location = ?, description = ?, image = ?, thumbnail = ?, sort_order = ?
    WHERE id = ?
  `).run(b.title, b.event_date || '', b.location || 'જામનગર', b.description || '', b.image || '/uploads/social/social-1.jpg', b.thumbnail || '', Number(b.sort_order) || 0, req.params.id);
  res.json({ success: true });
});

app.delete('/api/social/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM social_events WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// ==================== ADMIN CRUD: REVIEWS & FAQS ====================

app.post('/api/reviews', requireAdmin, (req, res) => {
  const b = req.body;
  const info = db.prepare('INSERT INTO reviews (author_name, role_or_location, rating, quote, sort_order) VALUES (?, ?, ?, ?, ?)')
    .run(b.author_name, b.role_or_location || 'જામનગર', Number(b.rating) || 5, b.quote, Number(b.sort_order) || 0);
  res.status(201).json({ id: info.lastInsertRowid });
});

app.put('/api/reviews/:id', requireAdmin, (req, res) => {
  const b = req.body;
  db.prepare('UPDATE reviews SET author_name = ?, role_or_location = ?, rating = ?, quote = ?, sort_order = ? WHERE id = ?')
    .run(b.author_name, b.role_or_location || 'જામનગર', Number(b.rating) || 5, b.quote, Number(b.sort_order) || 0, req.params.id);
  res.json({ success: true });
});

app.delete('/api/reviews/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM reviews WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

app.post('/api/faqs', requireAdmin, (req, res) => {
  const b = req.body;
  const info = db.prepare('INSERT INTO faqs (question, answer, sort_order) VALUES (?, ?, ?)')
    .run(b.question, b.answer, Number(b.sort_order) || 0);
  res.status(201).json({ id: info.lastInsertRowid });
});

app.put('/api/faqs/:id', requireAdmin, (req, res) => {
  const b = req.body;
  db.prepare('UPDATE faqs SET question = ?, answer = ?, sort_order = ? WHERE id = ?')
    .run(b.question, b.answer, Number(b.sort_order) || 0, req.params.id);
  res.json({ success: true });
});

app.delete('/api/faqs/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM faqs WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// ==================== ADMIN: INQUIRIES & SETTINGS ====================

app.get('/api/inquiries', requireAdmin, (req, res) => {
  res.json(db.prepare('SELECT * FROM inquiries ORDER BY id DESC').all());
});

app.put('/api/inquiries/:id', requireAdmin, (req, res) => {
  db.prepare('UPDATE inquiries SET status = ? WHERE id = ?').run(req.body.status || 'પૂર્ણ', req.params.id);
  res.json({ success: true });
});

app.delete('/api/inquiries/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM inquiries WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

app.put('/api/settings', requireAdmin, (req, res) => {
  const stmt = db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)');
  for (const [k, v] of Object.entries(req.body || {})) {
    if (k !== 'admin_password_hash' && k !== 'admin_username') {
      stmt.run(k, String(v));
    }
  }
  res.json({ success: true });
});

// Drag & Drop Reorder Endpoint for projects, products, social, reviews, faqs
app.post('/api/:table/reorder', requireAdmin, (req, res) => {
  const tableMap = {
    projects: 'projects',
    products: 'products',
    social: 'social_events',
    reviews: 'reviews',
    faqs: 'faqs'
  };
  const table = tableMap[req.params.table];
  if (!table) return res.status(400).json({ error: 'અમાન્ય ટેબલ' });
  const ids = Array.isArray(req.body.ids) ? req.body.ids : [];
  const stmt = db.prepare(`UPDATE ${table} SET sort_order = ? WHERE id = ?`);
  ids.forEach((id, idx) => stmt.run(idx + 1, id));
  res.json({ success: true });
});

// Clean route fallback for /projects/:slug & /products/:id -> detail pages
app.get('/projects/:slug', (req, res, next) => {
  const filePath = path.join(__dirname, 'public', 'projects', 'detail.html');
  if (fs.existsSync(filePath)) return res.sendFile(filePath);
  next();
});

app.get('/products/:id', (req, res, next) => {
  const filePath = path.join(__dirname, 'public', 'products', 'detail.html');
  if (fs.existsSync(filePath)) return res.sendFile(filePath);
  next();
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Shree Rameshwar Krupa server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
