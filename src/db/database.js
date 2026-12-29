const { DatabaseSync } = require('node:sqlite');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');

const bundledDb = path.join(__dirname, '..', '..', 'data', 'rameshwar.db');
let dbFilePath = bundledDb;

if (process.env.VERCEL) {
  const tmpDb = '/tmp/rameshwar.db';
  if (!fs.existsSync(tmpDb) && fs.existsSync(bundledDb)) {
    fs.copyFileSync(bundledDb, tmpDb);
  }
  dbFilePath = tmpDb;
} else {
  const dataDir = path.dirname(bundledDb);
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
}

const db = new DatabaseSync(dbFilePath);

function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      title_en TEXT DEFAULT '',
      category TEXT NOT NULL,
      status TEXT DEFAULT 'ચાલુ પ્રોજેક્ટ',
      location TEXT NOT NULL,
      price_label TEXT DEFAULT '',
      area_label TEXT DEFAULT '',
      description TEXT NOT NULL,
      amenities TEXT DEFAULT '[]',
      contacts TEXT DEFAULT '[]',
      image TEXT NOT NULL,
      gallery TEXT DEFAULT '[]',
      is_featured INTEGER DEFAULT 1,
      sort_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      name_en TEXT DEFAULT '',
      category TEXT NOT NULL,
      size_thickness TEXT DEFAULT '',
      finish TEXT DEFAULT '',
      price_label TEXT DEFAULT '',
      description TEXT DEFAULT '',
      image TEXT NOT NULL,
      gallery TEXT DEFAULT '[]',
      in_stock INTEGER DEFAULT 1,
      sort_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS social_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      event_date TEXT DEFAULT '',
      location TEXT DEFAULT 'જામનગર',
      description TEXT DEFAULT '',
      image TEXT NOT NULL,
      sort_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      author_name TEXT NOT NULL,
      role_or_location TEXT DEFAULT '',
      rating INTEGER DEFAULT 5,
      quote TEXT NOT NULL,
      sort_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS faqs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      sort_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT DEFAULT 'સામાન્ય પૂછપરછ',
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT DEFAULT '',
      project_or_subject TEXT DEFAULT '',
      message TEXT DEFAULT '',
      status TEXT DEFAULT 'નવું',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);

  try {
    db.exec("ALTER TABLE products ADD COLUMN gallery TEXT DEFAULT '[]'");
  } catch {}
  try {
    db.exec("ALTER TABLE projects ADD COLUMN thumbnail TEXT DEFAULT ''");
  } catch {}
  try {
    db.exec("ALTER TABLE products ADD COLUMN thumbnail TEXT DEFAULT ''");
  } catch {}
  try {
    db.exec("ALTER TABLE social_events ADD COLUMN thumbnail TEXT DEFAULT ''");
  } catch {}
  db.prepare("UPDATE projects SET thumbnail = '/uploads/projects/rameshwar-plaza-2.jpg' WHERE slug = 'rameshwar-plaza-2' AND (thumbnail IS NULL OR thumbnail = '')").run();

  seedInitialData();
}

function seedInitialData() {
  const projectCount = db.prepare('SELECT COUNT(*) AS c FROM projects').get().c;
  if (projectCount === 0) {
    const insertProject = db.prepare(`
      INSERT INTO projects (slug, title, title_en, category, status, location, price_label, area_label, description, amenities, contacts, image, gallery, is_featured, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const projects = [
      [
        'rameshwar-plaza-2',
        'રામેશ્વર પ્લાઝા - ૨',
        'Rameshwar Plaza 2',
        'કોમર્શિયલ',
        'બુકિંગ ચાલુ',
        'જકાતનાકા પાસે, ગોકુલ નગર, રડાર મેઇન રોડ, જામનગર',
        'પૂછપરછ માટે કોલ કરો',
        '400 / 500 / 800 ચો.ફૂટ',
        'ગોકુલ નગર રડાર મેઇન રોડ પર પ્રીમિયમ શોપ અને શોરૂમ પ્રોજેક્ટ. બેઝમેન્ટ પાર્કિંગ, આધુનિક બ્રિક-ગ્લાસ એલિવેશન અને શ્રેષ્ઠ બિઝનેસ લોકેશન.',
        JSON.stringify(['બેઝમેન્ટ પાર્કિંગ', '400 થી 800 ફૂટના શોરૂમ', 'મેઇન રોડ ફ્રન્ટેજ', 'આધુનિક એલિવેશન', '24x7 પાણી અને સિક્યોરિટી']),
        JSON.stringify([
          { name: 'જમનભાઈ રાઠોડ', phone: '90992 14443' },
          { name: 'કરણસિંહ જાડેજા', phone: '63559 65350' },
          { name: 'દેવરાજભાઈ ડાભી', phone: '97231 20016' }
        ]),
        '/uploads/projects/rameshwar-plaza-2.jpg',
        JSON.stringify(['/uploads/projects/rameshwar-plaza-2.jpg', '/uploads/projects/rameshwar-plaza-2-flyer.jpg', '/uploads/projects/rameshwar-plaza-2-interior.jpg']),
        1, 1
      ],
      [
        'the-sun-industrial',
        'ધ સન ઇન્ડસ્ટ્રિયલ',
        'The Sun Industrial',
        'ઇન્ડસ્ટ્રિયલ',
        'બુકિંગ ચાલુ (માત્ર 20% થી)',
        'કુબેર-૧, ઊર્જા ઇન્ડસ્ટ્રિયલ પાર્કની બાજુમાં, દરેડ, જામનગર',
        'સરળ હપ્તે બુકિંગ માત્ર 20% થી',
        '75 મી. DP રોડ પર શેડ અને દુકાનો',
        'જામનગરમાં 75 મીટરના DP રોડ (ભવિષ્યનો બીજો રીંગ રોડ) પર ઉદ્યોગકારો માટે નંબર-૧ ઇન્ડસ્ટ્રિયલ શેડ અને દુકાનોનો પ્રોજેક્ટ.',
        JSON.stringify(['RCC બીમ-કોલમ સ્ટ્રક્ચર', 'સી.સી. રોડ', 'પાણીનો પર્સનલ બોર', 'સ્ટ્રીટ લાઇટ', 'ફોરવ્હીલ પાર્કિંગ', 'અંડરગ્રાઉન્ડ ડ્રેનેજ']),
        JSON.stringify([
          { name: 'વિવેક જમનભાઈ રાઠોડ', phone: '81601 59613' },
          { name: 'ભાવેશભાઈ પટેલ', phone: '97125 85988' },
          { name: 'દેવરાજભાઈ ડાભી', phone: '97231 20016' },
          { name: 'ધર્મેશભાઈ પીઠવા', phone: '94262 49626' }
        ]),
        '/uploads/projects/the-sun-industrial.jpg',
        JSON.stringify(['/uploads/projects/the-sun-industrial.jpg']),
        1, 2
      ],
      [
        'shree-rameshwar-bungalows',
        'શ્રી રામેશ્વર બંગ્લોઝ (મયુર એવન્યુ)',
        'Shree Rameshwar Bungalows',
        'રહેણાંક',
        'બુકિંગ ચાલુ',
        'ગોકુલનગર, કંસુમરા પાટીયા પાસે, માધવબાગ-૬ ની પાછળ, જામનગર',
        'માત્ર ₹17.51 લાખથી શરૂ',
        '1, 2, 3 અને 4 BHK બંગ્લોઝ',
        'વેદિકા કન્સ્ટ્રક્શન અને શ્રી રામેશ્વર કૃપા દ્વારા પરિવાર માટે શાંત અને સુવિધાસભર 1, 2, 3 અને 4 BHK બંગ્લોઝ. સરકારશ્રીના નિયમ મુજબ ₹2.67 લાખ સુધીની સબસીડી ઉપલબ્ધ.',
        JSON.stringify(['₹2.67 લાખ સબસીડી પાત્ર', 'ભવ્ય એન્ટ્રી ગેટ', 'સી.સી. રોડ અને સ્ટ્રીટ લાઇટ', 'વાસ્તુશાસ્ત્ર મુજબ ડિઝાઇન', 'બેંક લોન ઉપલબ્ધ']),
        JSON.stringify([
          { name: 'વિવેક રાઠોડ', phone: '81601 59613' },
          { name: 'સંદિપ રાઠોડ', phone: '96389 04444' },
          { name: 'અમૃતભાઈ નકુમ', phone: '82007 22017' }
        ]),
        '/uploads/projects/shree-rameshwar-bungalows.jpg',
        JSON.stringify(['/uploads/projects/shree-rameshwar-bungalows.jpg']),
        1, 3
      ],
      [
        'vinayak-industrial-hub',
        'વિનાયક ઇન્ડસ્ટ્રિયલ હબ',
        'Vinayak Industrial Hub',
        'ઇન્ડસ્ટ્રિયલ',
        'પ્લોટ તથા શેડ ઉપલબ્ધ',
        'દરેડ - જામનગર ઇન્ડસ્ટ્રિયલ ઝોન',
        'પૂછપરછ માટે કોલ કરો',
        'વિવિધ માપના ઇન્ડસ્ટ્રિયલ પ્લોટ અને શેડ',
        'વિશાળ 27 મીટર, 18 મીટર અને 15 મીટરના વાઇડ રોડ સાથે સુવ્યવસ્થિત ઇન્ડસ્ટ્રિયલ પ્લોટિંગ, કોમન પ્લોટ અને સરળ ટ્રાન્સપોર્ટેશન સુવિધા.',
        JSON.stringify(['27 મી. અને 18 મી. વાઇડ રોડ', 'કોમન પ્લોટ સુવિધા', 'ઇન્ડસ્ટ્રિયલ વીજ કનેક્શન સુવિધા', 'ક્લિયર ટાઇટલ દસ્તાવેજ']),
        JSON.stringify([
          { name: 'જમનભાઈ રાઠોડ', phone: '90992 14443' },
          { name: 'રસિકભાઈ પટેલ', phone: '94272 82221' },
          { name: 'અમુભાઈ નકુમ', phone: '82007 22017' }
        ]),
        '/uploads/projects/vinayak-industrial-hub.jpg',
        JSON.stringify(['/uploads/projects/vinayak-industrial-hub.jpg']),
        1, 4
      ],
      [
        'kuber-park-1',
        'કુબેર પાર્ક - ૧',
        'Kuber Park - 1',
        'ઇન્ડસ્ટ્રિયલ',
        'વેચાણ ચાલુ',
        'ઊર્જા ઇન્ડસ્ટ્રિયલ પાર્કની બાજુમાં, શ્રીનાથજી ઇન્ડસ્ટ્રિયલની પાછળ, દરેડ, જામનગર',
        'રોકાણ માટે સુવર્ણ તક',
        '75 મી. DP રોડ ટચ',
        'લાલપુર બાયપાસ અને GIDC ફેઝ-૨/૩ ની નજીક દરેડમાં બિઝનેસ વધારવા માટેનું શ્રેષ્ઠ ઇન્ડસ્ટ્રિયલ પ્લોટિંગ લોકેશન.',
        JSON.stringify(['75 મી. DP રોડ', 'લાલપુર બાયપાસ કનેક્ટિવિટી', 'GIDC ફેઝ-૨ અને ૩ ની નજીક', 'તાત્કાલિક પઝેશન']),
        JSON.stringify([
          { name: 'જમનભાઈ રાઠોડ', phone: '90992 14443' },
          { name: 'સુભમભાઈ રાઠોડ', phone: '63555 60403' }
        ]),
        '/uploads/projects/kuber-park-1.jpg',
        JSON.stringify(['/uploads/projects/kuber-park-1.jpg']),
        1, 5
      ]
    ];
    projects.forEach(p => insertProject.run(...p));
  }

  const productCount = db.prepare('SELECT COUNT(*) AS c FROM products').get().c;
  if (productCount === 0) {
    const insertProduct = db.prepare(`
      INSERT INTO products (name, name_en, category, size_thickness, finish, price_label, description, image, gallery, in_stock, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const products = [
      ['પ્રિમિયમ કોટા સ્ટોન', 'Premium Kota Stone', 'કોટા સ્ટોન', '22x22 / 24x24 ઇંચ (25mm–30mm)', 'રફ અને મિરર પોલિશ', 'હોલસેલ ભાવે ઉપલબ્ધ', 'ઘર, ફેક્ટરી, ગોડાઉન અને પાર્કિંગ માટે મજબૂત અને ટકાઉ ઓરિજિનલ કોટા સ્ટોન.', '/uploads/products/kota-stone.jpg', JSON.stringify(['/uploads/products/kota-stone.jpg', '/uploads/products/kota-stone-flooring.jpg', '/uploads/products/kota-stone-closeup.jpg']), 1, 1],
      ['મકરાણા વ્હાઇટ મારબલ', 'Makrana White Marble', 'મારબલ', 'કસ્ટમ સ્લેબ સાઇઝ (18mm)', 'હાઇ-ગ્લોસ પોલિશ', 'ફેક્ટરી રેટથી ઉપલબ્ધ', 'મંદિર, બંગ્લોઝ અને લક્ઝરી ફ્લોરિંગ માટે ઉત્તમ ગુણવત્તાનો વ્હાઇટ મારબલ.', '/uploads/products/makrana-marble.jpg', JSON.stringify(['/uploads/products/makrana-marble.jpg']), 1, 2],
      ['બ્લેક ગેલેક્સી ગ્રેનાઈટ', 'Black Galaxy Granite', 'ગ્રેનાઈટ', '18mm – 20mm સ્લેબ', 'મિરર પોલિશ', 'પૂછપરછ માટે કોલ કરો', 'કિચન પ્લેટફોર્મ, સ્ટેરકેસ અને શોરૂમ ફ્લોરિંગ માટે પ્રીમિયમ બ્લેક ગ્રેનાઈટ.', '/uploads/products/black-galaxy-granite.jpg', JSON.stringify(['/uploads/products/black-galaxy-granite.jpg']), 1, 3],
      ['સાઉથ રેડ અને લેધર ગ્રેનાઈટ', 'South Red & Leather Granite', 'ગ્રેનાઈટ', '18mm સ્લેબ', 'લેધર / ફ્લેમ્ડ / પોલિશ', 'હોલસેલ અને રિટેલ', 'એલિવેશન, પાર્કિંગ અને કોમર્શિયલ બિલ્ડિંગ માટે આકર્ષક ગ્રેનાઈટ વેરાયટી.', '/uploads/products/red-leather-granite.jpg', JSON.stringify(['/uploads/products/red-leather-granite.jpg']), 1, 4]
    ];
    products.forEach(pr => insertProduct.run(...pr));
  } else {
    // Upgrade seeded default product images if they still point to banner-main.jpg
    db.prepare("UPDATE products SET image = '/uploads/products/kota-stone.jpg', gallery = '[\"/uploads/products/kota-stone.jpg\"]' WHERE id = 1 AND image = '/uploads/office/banner-main.jpg'").run();
    db.prepare("UPDATE products SET image = '/uploads/products/makrana-marble.jpg', gallery = '[\"/uploads/products/makrana-marble.jpg\"]' WHERE id = 2 AND image = '/uploads/office/banner-main.jpg'").run();
    db.prepare("UPDATE products SET image = '/uploads/products/black-galaxy-granite.jpg', gallery = '[\"/uploads/products/black-galaxy-granite.jpg\"]' WHERE id = 3 AND image = '/uploads/office/banner-main.jpg'").run();
    db.prepare("UPDATE products SET image = '/uploads/products/red-leather-granite.jpg', gallery = '[\"/uploads/products/red-leather-granite.jpg\"]' WHERE id = 4 AND image = '/uploads/office/banner-main.jpg'").run();
  }

  const socialCount = db.prepare('SELECT COUNT(*) AS c FROM social_events').get().c;
  if (socialCount === 0) {
    const insertSocial = db.prepare(`
      INSERT INTO social_events (title, event_date, location, description, image, sort_order)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    const titles = [
      'શ્રી સમસ્ત સતવારા સમાજ, જામનગર — દીપ પ્રાગટ્ય અને સ્વાગત સમારોહ',
      'શ્રી સમસ્ત સતવારા મહામંડળ — વાર્ષિક સાધારણ સભા',
      'સામાજિક એકતા અને સાંસ્કૃતિક કાર્યક્રમ, જામનગર',
      'સેવા પખવાડિયા અંતર્ગત સન્માન સમારોહ',
      'સમાજના વડીલો અને કાર્યકરો સાથે મહત્વપૂર્ણ બેઠક',
      'સામાજિક આગેવાનો સાથે શુભેચ્છા મુલાકાત',
      'સમાજ ઉત્કર્ષ અને સન્માન સમારોહ',
      'સામાજિક કાર્યક્રમમાં આગેવાનોનું સન્માન',
      'સતવારા સમાજ સમૂહ સન્માન અને એકતા',
      'સામાજિક સમારોહમાં અતિથિ વિશેષ સન્માન',
      'વડીલોના આશીર્વાદ અને સ્વાગત કાર્યક્રમ',
      'સમાજ સેવા અને રાષ્ટ્રભક્તિ અભિયાન',
      'રાષ્ટ્રધ્વજ સાથે સ્વતંત્રતા પર્વની ઉજવણી',
      'સામાજિક સત્કાર સમારોહ અને શુભેચ્છા',
      'સમાજના આગેવાનો સાથે ગ્રુપ તસ્વીર',
      'સામાજિક કાર્યક્રમ — સામૂહિક ઉપસ્થિતિ'
    ];
    for (let i = 1; i <= 19; i++) {
      insertSocial.run(
        titles[i - 1] || `સામાજિક સેવા કાર્યક્રમ #${i}`,
        '2025-2026',
        'જામનગર, ગુજરાત',
        'શ્રી રામેશ્વર કૃપા પરિવાર દ્વારા સમાજ સેવા, એકતા અને સાંસ્કૃતિક ઉત્કર્ષના કાર્યક્રમો.',
        `/uploads/social/social-${i}.jpg`,
        i
      );
    }
  } else {
    // Ensure the 3 newly added social photos (17, 18, 19) are also in existing DB
    const extraSocial = [
      [17, 'સમાજ સેવા અને સામાજિક એકતા સમારોહ — જામનગર', '/uploads/social/social-17.jpg'],
      [18, 'સામાજિક આગેવાનો અને વડીલો સાથે વિશેષ ઉપસ્થિતિ', '/uploads/social/social-18.jpg'],
      [19, 'શ્રી સમસ્ત સતવારા સમાજ — સામાજિક સેવા કાર્યક્રમ', '/uploads/social/social-19.jpg']
    ];
    for (const [ord, ttl, imgPath] of extraSocial) {
      const exists = db.prepare('SELECT id FROM social_events WHERE image = ?').get(imgPath);
      if (!exists) {
        db.prepare('INSERT INTO social_events (title, event_date, location, description, image, sort_order) VALUES (?, ?, ?, ?, ?, ?)')
          .run(ttl, '2026', 'જામનગર, ગુજરાત', 'શ્રી રામેશ્વર કૃપા પરિવાર દ્વારા સમાજ સેવા અને સાંસ્કૃતિક કાર્યક્રમો.', imgPath, ord);
      }
    }
  }

  const reviewCount = db.prepare('SELECT COUNT(*) AS c FROM reviews').get().c;
  if (reviewCount === 0) {
    const insertReview = db.prepare('INSERT INTO reviews (author_name, role_or_location, rating, quote, sort_order) VALUES (?, ?, ?, ?, ?)');
    insertReview.run('મહેશભાઈ કણજારીયા', 'દરેડ, જામનગર', 5, 'અમે ધ સન ઇન્ડસ્ટ્રિયલમાં શેડ બુક કરાવ્યો હતો. 1995 થી ચાલતો રાઠોડ પરિવારનો વિશ્વાસ અને સમયસર પઝેશન ખરેખર પ્રશંસનીય છે.', 1);
    insertReview.run('રાજેશભાઈ પરમાર', 'ગોકુલ નગર, જામનગર', 5, 'રામેશ્વર પ્લાઝા-૨ માં શોરૂમ અને બાંધકામ માટે કોટા સ્ટોન તથા ગ્રેનાઈટ બધું એક જ જગ્યાએ ઉત્તમ ક્વોલિટીમાં મળી ગયું.', 2);
    insertReview.run('કિશોરભાઈ સોનગરા', 'મયુર એવન્યુ, જામનગર', 5, 'શ્રી રામેશ્વર બંગ્લોઝમાં ક્લિયર ટાઇટલ દસ્તાવેજ, બેંક લોન અને સબસીડીમાં પૂરો સહયોગ મળ્યો. પરિવાર માટે શ્રેષ્ઠ ઘર મળ્યું.', 3);
    insertReview.run('પ્રવિણભાઈ ચાવડા', 'NRI ગ્રાહક (દુબઈ / જામનગર)', 5, 'વિદેશમાં હોવા છતાં પ્લોટની પસંદગીથી લઈને દસ્તાવેજ સુધીની બધી પ્રક્રિયા પારદર્શક રીતે પૂરી કરી આપી.', 4);
  }

  const faqCount = db.prepare('SELECT COUNT(*) AS c FROM faqs').get().c;
  if (faqCount === 0) {
    const insertFaq = db.prepare('INSERT INTO faqs (question, answer, sort_order) VALUES (?, ?, ?)');
    insertFaq.run('શ્રી રામેશ્વર કૃપા કયા પ્રકારના પ્રોજેક્ટ્સ બનાવે છે?', 'અમે 1995 થી જામનગરમાં રહેણાંક બંગ્લોઝ, કોમર્શિયલ શોરૂમ-દુકાનો, ઇન્ડસ્ટ્રિયલ પ્લોટ તથા શેડ તેમજ કોટા સ્ટોન, મારબલ અને ગ્રેનાઈટના વ્યવસાય સાથે જોડાયેલા છીએ.', 1);
    insertFaq.run('શું તમારા પ્રોજેક્ટ્સ પર બેંક લોન અને સરકારી સબસીડી ઉપલબ્ધ છે?', 'હા, અમારા રહેણાંક અને કોમર્શિયલ પ્રોજેક્ટ્સ ક્લિયર ટાઇટલ ધરાવે છે અને નિયમ મુજબ બેંક લોન તથા પાત્રતા મુજબ ₹2.67 લાખ સુધીની સરકારી સબસીડીનો લાભ મળે છે.', 2);
    insertFaq.run('શું કોટા સ્ટોન, મારબલ અને ગ્રેનાઈટ હોલસેલ ભાવે મળે છે?', 'હા, અમારી પાસે કોટા સ્ટોન, વ્હાઇટ મારબલ અને વિવિધ ગ્રેનાઈટ સ્લેબ ફેક્ટરી/હોલસેલ ભાવે રિટેલ અને બિલ્ડરો માટે ઉપલબ્ધ છે.', 3);
    insertFaq.run('સાઇટ વિઝિટ કે પ્રોપર્ટી બુકિંગ માટે કોનો સંપર્ક કરવો?', 'રિયલ એસ્ટેટ માટે જમનભાઈ રાઠોડ (+91 90992 14443), સુભમભાઈ (+91 63555 60403) અથવા વિવેકભાઈ (+91 81601 59613) નો સંપર્ક કરી શકો છો. સ્ટોન/મારબલ માટે ભરતભાઈ (+91 87807 56946) ને કોલ કરો.', 4);
    insertFaq.run('શું NRI ગ્રાહકો જામનગરમાં સુરક્ષિત રીતે રોકાણ કરી શકે છે?', 'હા, NRI ગ્રાહકો માટે વિડીયો સાઇટ વિઝિટ, કાયદેસર દસ્તાવેજ અને પાવર ઓફ એટર્ની દ્વારા સરળ રોકાણની સુવિધા ઉપલબ્ધ છે.', 5);
  }

  const adminPassSetting = db.prepare("SELECT value FROM settings WHERE key = 'admin_password_hash'").get();
  if (!adminPassSetting || process.env.ADMIN_USER || process.env.ADMIN_PASS) {
    const insertSetting = db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)');
    if (process.env.ADMIN_USER || !adminPassSetting) {
      insertSetting.run('admin_username', process.env.ADMIN_USER || 'srk_ramadmin_95');
    }
    if (process.env.ADMIN_PASS || !adminPassSetting) {
      const hash = bcrypt.hashSync(process.env.ADMIN_PASS || 'eirk2ppqjX!GYyy*', 10);
      insertSetting.run('admin_password_hash', hash);
    }
  }
  if (!adminPassSetting) {
    const insertSetting = db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)');
    insertSetting.run('brand_name', 'શ્રી રામેશ્વર કૃપા');
    insertSetting.run('brand_since', '1995');
    insertSetting.run('address_gu', 'શ્રી રામેશ્વર કૃપા, દ્વારકેશ-5, સાંઢિયા પૂલ પાસે, ગોકુલ નગર, જામનગર, ગુજરાત - 361006');
    insertSetting.run('address_en', 'Shree Rameshwar Krupa, Dwarkesh-5, Near Sandhiya Pul, Gokul Nagar, Jamnagar, Gujarat - 361006');
    insertSetting.run('primary_phone', '+91 90992 14443');
    insertSetting.run('whatsapp_phone', '919099214443');
    db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES ('email', 'info@shreerameshwarkrupa.com')").run();
    db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES ('compass_image', '/assets/brand/shiva-rameshwar.png')").run();
    db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES ('hero_image', '/uploads/office/rameshwar-avenue.jpg')").run();
  } else {
    if (!db.prepare("SELECT value FROM settings WHERE key = 'compass_image'").get()) {
      db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES ('compass_image', '/assets/brand/shiva-rameshwar.png')").run();
    }
    db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES ('hero_image', '/uploads/office/rameshwar-avenue.jpg')").run();
  }
}

module.exports = { db, initDatabase };
