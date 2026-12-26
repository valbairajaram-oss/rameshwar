-- Shree Rameshwar Krupa Database Backup
-- Generated: 2026-12-26T04:48:11.716Z

DROP TABLE IF EXISTS projects;
CREATE TABLE projects (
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
    , thumbnail TEXT DEFAULT '');
INSERT INTO projects (id, slug, title, title_en, category, status, location, price_label, area_label, description, amenities, contacts, image, gallery, is_featured, sort_order, created_at, thumbnail) VALUES (1, 'rameshwar-plaza-2', 'રામેશ્વર પ્લાઝા - ૨', 'Rameshwar Plaza 2', 'કોમર્શિયલ', 'બુકિંગ ચાલુ', 'જકાતનાકા પાસે, ગોકુલ નગર, રડાર મેઇન રોડ, જામનગર', 'પૂછપરછ માટે કોલ કરો', '400 / 500 / 800 ચો.ફૂટ', 'ગોકુલ નગર રડાર મેઇન રોડ પર પ્રીમિયમ શોપ અને શોરૂમ પ્રોજેક્ટ. બેઝમેન્ટ પાર્કિંગ, આધુનિક બ્રિક-ગ્લાસ એલિવેશન અને શ્રેષ્ઠ બિઝનેસ લોકેશન.', '[]', '[]', '/uploads/projects/rameshwar-plaza-2.jpg', '["/uploads/projects/rameshwar-plaza-2.jpg","/uploads/projects/rameshwar-plaza-2-flyer.jpg"]', 1, 1, '2026-12-25 12:28:31', '/uploads/projects/1798218422895-screenshot-1.png');
INSERT INTO projects (id, slug, title, title_en, category, status, location, price_label, area_label, description, amenities, contacts, image, gallery, is_featured, sort_order, created_at, thumbnail) VALUES (2, 'the-sun-industrial', 'ધ સન ઇન્ડસ્ટ્રિયલ', 'The Sun Industrial', 'ઇન્ડસ્ટ્રિયલ', 'બુકિંગ ચાલુ (માત્ર 20% થી)', 'કુબેર-૧, ઊર્જા ઇન્ડસ્ટ્રિયલ પાર્કની બાજુમાં, દરેડ, જામનગર', 'સરળ હપ્તે બુકિંગ માત્ર 20% થી', '75 મી. DP રોડ પર શેડ અને દુકાનો', 'જામનગરમાં 75 મીટરના DP રોડ (ભવિષ્યનો બીજો રીંગ રોડ) પર ઉદ્યોગકારો માટે નંબર-૧ ઇન્ડસ્ટ્રિયલ શેડ અને દુકાનોનો પ્રોજેક્ટ.', '[]', '[]', '/uploads/projects/the-sun-industrial.jpg', '["/uploads/projects/the-sun-industrial.jpg"]', 1, 3, '2026-12-25 12:28:32', '/uploads/projects/1798218676575-screenshot-4.png');
INSERT INTO projects (id, slug, title, title_en, category, status, location, price_label, area_label, description, amenities, contacts, image, gallery, is_featured, sort_order, created_at, thumbnail) VALUES (3, 'shree-rameshwar-bungalows', 'શ્રી રામેશ્વર બંગ્લોઝ (મયુર એવન્યુ)', 'Shree Rameshwar Bungalows', 'રહેણાંક', 'બુકિંગ ચાલુ', 'ગોકુલનગર, કંસુમરા પાટીયા પાસે, માધવબાગ-૬ ની પાછળ, જામનગર', 'માત્ર ₹17.51 લાખથી શરૂ', '1, 2, 3 અને 4 BHK બંગ્લોઝ', 'વેદિકા કન્સ્ટ્રક્શન અને શ્રી રામેશ્વર કૃપા દ્વારા પરિવાર માટે શાંત અને સુવિધાસભર 1, 2, 3 અને 4 BHK બંગ્લોઝ. સરકારશ્રીના નિયમ મુજબ ₹2.67 લાખ સુધીની સબસીડી ઉપલબ્ધ.', '[]', '[]', '/uploads/projects/shree-rameshwar-bungalows.jpg', '["/uploads/projects/shree-rameshwar-bungalows.jpg"]', 1, 2, '2026-12-25 12:28:32', '/uploads/projects/1798218594020-screenshot-2.png');
INSERT INTO projects (id, slug, title, title_en, category, status, location, price_label, area_label, description, amenities, contacts, image, gallery, is_featured, sort_order, created_at, thumbnail) VALUES (4, 'vinayak-industrial-hub', 'વિનાયક ઇન્ડસ્ટ્રિયલ હબ', 'Vinayak Industrial Hub', 'ઇન્ડસ્ટ્રિયલ', 'પ્લોટ તથા શેડ ઉપલબ્ધ', 'દરેડ - જામનગર ઇન્ડસ્ટ્રિયલ ઝોન', 'પૂછપરછ માટે કોલ કરો', 'વિવિધ માપના ઇન્ડસ્ટ્રિયલ પ્લોટ અને શેડ', 'વિશાળ 27 મીટર, 18 મીટર અને 15 મીટરના વાઇડ રોડ સાથે સુવ્યવસ્થિત ઇન્ડસ્ટ્રિયલ પ્લોટિંગ, કોમન પ્લોટ અને સરળ ટ્રાન્સપોર્ટેશન સુવિધા.', '[]', '[]', '/uploads/projects/vinayak-industrial-hub.jpg', '["/uploads/projects/vinayak-industrial-hub.jpg"]', 1, 5, '2026-12-25 12:28:32', '/uploads/projects/1798219037867-screenshot-6.png');
INSERT INTO projects (id, slug, title, title_en, category, status, location, price_label, area_label, description, amenities, contacts, image, gallery, is_featured, sort_order, created_at, thumbnail) VALUES (5, 'kuber-park-1', 'કુબેર પાર્ક - ૧', 'Kuber Park - 1', 'ઇન્ડસ્ટ્રિયલ', 'વેચાણ ચાલુ', 'ઊર્જા ઇન્ડસ્ટ્રિયલ પાર્કની બાજુમાં, શ્રીનાથજી ઇન્ડસ્ટ્રિયલની પાછળ, દરેડ, જામનગર', 'રોકાણ માટે સુવર્ણ તક', '75 મી. DP રોડ ટચ', 'લાલપુર બાયપાસ અને GIDC ફેઝ-૨/૩ ની નજીક દરેડમાં બિઝનેસ વધારવા માટેનું શ્રેષ્ઠ ઇન્ડસ્ટ્રિયલ પ્લોટિંગ લોકેશન.', '[]', '[]', '/uploads/projects/kuber-park-1.jpg', '["/uploads/projects/kuber-park-1.jpg"]', 1, 4, '2026-12-25 12:28:32', '/uploads/projects/1798218955354-screenshot-5.png');

DROP TABLE IF EXISTS products;
CREATE TABLE products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      name_en TEXT DEFAULT '',
      category TEXT NOT NULL,
      size_thickness TEXT DEFAULT '',
      finish TEXT DEFAULT '',
      price_label TEXT DEFAULT '',
      description TEXT DEFAULT '',
      image TEXT NOT NULL,
      in_stock INTEGER DEFAULT 1,
      sort_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    , gallery TEXT DEFAULT '[]', thumbnail TEXT DEFAULT '');
INSERT INTO products (id, name, name_en, category, size_thickness, finish, price_label, description, image, in_stock, sort_order, created_at, gallery, thumbnail) VALUES (1, 'પ્રિમિયમ કોટા સ્ટોન', 'Premium Kota Stone', 'કોટા સ્ટોન', '22x22 / 24x24 ઇંચ (25mm–30mm)', 'રફ અને મિરર પોલિશ', 'હોલસેલ ભાવે ઉપલબ્ધ', 'ઘર, ફેક્ટરી, ગોડાઉન અને પાર્કિંગ માટે મજબૂત અને ટકાઉ ઓરિજિનલ કોટા સ્ટોન.', '/uploads/products/kota-stone.jpg', 1, 1, '2026-12-25 12:28:32', '["/uploads/products/kota-stone.jpg"]', '');
INSERT INTO products (id, name, name_en, category, size_thickness, finish, price_label, description, image, in_stock, sort_order, created_at, gallery, thumbnail) VALUES (2, 'મકરાણા વ્હાઇટ મારબલ', 'Makrana White Marble', 'મારબલ', 'કસ્ટમ સ્લેબ સાઇઝ (18mm)', 'હાઇ-ગ્લોસ પોલિશ', 'ફેક્ટરી રેટથી ઉપલબ્ધ', 'મંદિર, બંગ્લોઝ અને લક્ઝરી ફ્લોરિંગ માટે ઉત્તમ ગુણવત્તાનો વ્હાઇટ મારબલ.', '/uploads/products/makrana-marble.jpg', 1, 2, '2026-12-25 12:28:33', '["/uploads/products/makrana-marble.jpg"]', '');
INSERT INTO products (id, name, name_en, category, size_thickness, finish, price_label, description, image, in_stock, sort_order, created_at, gallery, thumbnail) VALUES (3, 'બ્લેક ગેલેક્સી ગ્રેનાઈટ', 'Black Galaxy Granite', 'ગ્રેનાઈટ', '18mm – 20mm સ્લેબ', 'મિરર પોલિશ', 'પૂછપરછ માટે કોલ કરો', 'કિચન પ્લેટફોર્મ, સ્ટેરકેસ અને શોરૂમ ફ્લોરિંગ માટે પ્રીમિયમ બ્લેક ગ્રેનાઈટ.', '/uploads/products/black-galaxy-granite.jpg', 1, 3, '2026-12-25 12:28:33', '["/uploads/products/black-galaxy-granite.jpg"]', '');
INSERT INTO products (id, name, name_en, category, size_thickness, finish, price_label, description, image, in_stock, sort_order, created_at, gallery, thumbnail) VALUES (4, 'સાઉથ રેડ અને લેધર ગ્રેનાઈટ', 'South Red & Leather Granite', 'ગ્રેનાઈટ', '18mm સ્લેબ', 'લેધર / ફ્લેમ્ડ / પોલિશ', 'હોલસેલ અને રિટેલ', 'એલિવેશન, પાર્કિંગ અને કોમર્શિયલ બિલ્ડિંગ માટે આકર્ષક ગ્રેનાઈટ વેરાયટી.', '/uploads/products/red-leather-granite.jpg', 1, 4, '2026-12-25 12:28:33', '["/uploads/products/red-leather-granite.jpg"]', '');

DROP TABLE IF EXISTS social_events;
CREATE TABLE social_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      event_date TEXT DEFAULT '',
      location TEXT DEFAULT 'જામનગર',
      description TEXT DEFAULT '',
      image TEXT NOT NULL,
      sort_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    , thumbnail TEXT DEFAULT '');
INSERT INTO social_events (id, title, event_date, location, description, image, sort_order, created_at, thumbnail) VALUES (1, 'શ્રી સમસ્ત સતવારા સમાજ, જામનગર — દીપ પ્રાગટ્ય અને સ્વાગત સમારોહ', '2025-2026', 'જામનગર, ગુજરાત', 'શ્રી રામેશ્વર કૃપા પરિવાર દ્વારા સમાજ સેવા, એકતા અને સાંસ્કૃતિક ઉત્કર્ષના કાર્યક્રમો.', '/uploads/social/social-1.jpg', 1, '2026-12-25 12:28:33', '');
INSERT INTO social_events (id, title, event_date, location, description, image, sort_order, created_at, thumbnail) VALUES (2, 'શ્રી સમસ્ત સતવારા મહામંડળ — વાર્ષિક સાધારણ સભા', '2025-2026', 'જામનગર, ગુજરાત', 'શ્રી રામેશ્વર કૃપા પરિવાર દ્વારા સમાજ સેવા, એકતા અને સાંસ્કૃતિક ઉત્કર્ષના કાર્યક્રમો.', '/uploads/social/social-2.jpg', 3, '2026-12-25 12:28:33', '');
INSERT INTO social_events (id, title, event_date, location, description, image, sort_order, created_at, thumbnail) VALUES (3, 'સામાજિક એકતા અને સાંસ્કૃતિક કાર્યક્રમ, જામનગર', '2025-2026', 'જામનગર, ગુજરાત', 'શ્રી રામેશ્વર કૃપા પરિવાર દ્વારા સમાજ સેવા, એકતા અને સાંસ્કૃતિક ઉત્કર્ષના કાર્યક્રમો.', '/uploads/social/social-3.jpg', 4, '2026-12-25 12:28:34', '');
INSERT INTO social_events (id, title, event_date, location, description, image, sort_order, created_at, thumbnail) VALUES (4, 'સેવા પખવાડિયા અંતર્ગત સન્માન સમારોહ', '2025-2026', 'જામનગર, ગુજરાત', 'શ્રી રામેશ્વર કૃપા પરિવાર દ્વારા સમાજ સેવા, એકતા અને સાંસ્કૃતિક ઉત્કર્ષના કાર્યક્રમો.', '/uploads/social/social-4.jpg', 11, '2026-12-25 12:28:34', '');
INSERT INTO social_events (id, title, event_date, location, description, image, sort_order, created_at, thumbnail) VALUES (5, 'સમાજના વડીલો અને કાર્યકરો સાથે મહત્વપૂર્ણ બેઠક', '2025-2026', 'જામનગર, ગુજરાત', 'શ્રી રામેશ્વર કૃપા પરિવાર દ્વારા સમાજ સેવા, એકતા અને સાંસ્કૃતિક ઉત્કર્ષના કાર્યક્રમો.', '/uploads/social/social-5.jpg', 6, '2026-12-25 12:28:34', '');
INSERT INTO social_events (id, title, event_date, location, description, image, sort_order, created_at, thumbnail) VALUES (6, 'સામાજિક આગેવાનો સાથે શુભેચ્છા મુલાકાત', '2025-2026', 'જામનગર, ગુજરાત', 'શ્રી રામેશ્વર કૃપા પરિવાર દ્વારા સમાજ સેવા, એકતા અને સાંસ્કૃતિક ઉત્કર્ષના કાર્યક્રમો.', '/uploads/social/social-6.jpg', 7, '2026-12-25 12:28:34', '');
INSERT INTO social_events (id, title, event_date, location, description, image, sort_order, created_at, thumbnail) VALUES (7, 'સમાજ ઉત્કર્ષ અને સન્માન સમારોહ', '2025-2026', 'જામનગર, ગુજરાત', 'શ્રી રામેશ્વર કૃપા પરિવાર દ્વારા સમાજ સેવા, એકતા અને સાંસ્કૃતિક ઉત્કર્ષના કાર્યક્રમો.', '/uploads/social/social-7.jpg', 8, '2026-12-25 12:28:34', '');
INSERT INTO social_events (id, title, event_date, location, description, image, sort_order, created_at, thumbnail) VALUES (8, 'સામાજિક કાર્યક્રમમાં આગેવાનોનું સન્માન', '2025-2026', 'જામનગર, ગુજરાત', 'શ્રી રામેશ્વર કૃપા પરિવાર દ્વારા સમાજ સેવા, એકતા અને સાંસ્કૃતિક ઉત્કર્ષના કાર્યક્રમો.', '/uploads/social/social-8.jpg', 9, '2026-12-25 12:28:34', '');
INSERT INTO social_events (id, title, event_date, location, description, image, sort_order, created_at, thumbnail) VALUES (9, 'સતવારા સમાજ સમૂહ સન્માન અને એકતા', '2025-2026', 'જામનગર, ગુજરાત', 'શ્રી રામેશ્વર કૃપા પરિવાર દ્વારા સમાજ સેવા, એકતા અને સાંસ્કૃતિક ઉત્કર્ષના કાર્યક્રમો.', '/uploads/social/social-9.jpg', 10, '2026-12-25 12:28:34', '');
INSERT INTO social_events (id, title, event_date, location, description, image, sort_order, created_at, thumbnail) VALUES (10, 'સામાજિક સમારોહમાં અતિથિ વિશેષ સન્માન', '2025-2026', 'જામનગર, ગુજરાત', 'શ્રી રામેશ્વર કૃપા પરિવાર દ્વારા સમાજ સેવા, એકતા અને સાંસ્કૃતિક ઉત્કર્ષના કાર્યક્રમો.', '/uploads/social/social-10.jpg', 12, '2026-12-25 12:28:35', '');
INSERT INTO social_events (id, title, event_date, location, description, image, sort_order, created_at, thumbnail) VALUES (11, 'વડીલોના આશીર્વાદ અને સ્વાગત કાર્યક્રમ', '2025-2026', 'જામનગર, ગુજરાત', 'શ્રી રામેશ્વર કૃપા પરિવાર દ્વારા સમાજ સેવા, એકતા અને સાંસ્કૃતિક ઉત્કર્ષના કાર્યક્રમો.', '/uploads/social/social-11.jpg', 13, '2026-12-25 12:28:35', '');
INSERT INTO social_events (id, title, event_date, location, description, image, sort_order, created_at, thumbnail) VALUES (12, 'સમાજ સેવા અને રાષ્ટ્રભક્તિ અભિયાન', '2025-2026', 'જામનગર, ગુજરાત', 'શ્રી રામેશ્વર કૃપા પરિવાર દ્વારા સમાજ સેવા, એકતા અને સાંસ્કૃતિક ઉત્કર્ષના કાર્યક્રમો.', '/uploads/social/social-12.jpg', 14, '2026-12-25 12:28:35', '');
INSERT INTO social_events (id, title, event_date, location, description, image, sort_order, created_at, thumbnail) VALUES (13, 'રાષ્ટ્રધ્વજ સાથે સ્વતંત્રતા પર્વની ઉજવણી', '2025-2026', 'જામનગર, ગુજરાત', 'શ્રી રામેશ્વર કૃપા પરિવાર દ્વારા સમાજ સેવા, એકતા અને સાંસ્કૃતિક ઉત્કર્ષના કાર્યક્રમો.', '/uploads/social/social-13.jpg', 15, '2026-12-25 12:28:36', '');
INSERT INTO social_events (id, title, event_date, location, description, image, sort_order, created_at, thumbnail) VALUES (14, 'સામાજિક સત્કાર સમારોહ અને શુભેચ્છા', '2025-2026', 'જામનગર, ગુજરાત', 'શ્રી રામેશ્વર કૃપા પરિવાર દ્વારા સમાજ સેવા, એકતા અને સાંસ્કૃતિક ઉત્કર્ષના કાર્યક્રમો.', '/uploads/social/social-14.jpg', 16, '2026-12-25 12:28:36', '');
INSERT INTO social_events (id, title, event_date, location, description, image, sort_order, created_at, thumbnail) VALUES (15, 'સમાજના આગેવાનો સાથે ગ્રુપ તસ્વીર', '2025-2026', 'જામનગર, ગુજરાત', 'શ્રી રામેશ્વર કૃપા પરિવાર દ્વારા સમાજ સેવા, એકતા અને સાંસ્કૃતિક ઉત્કર્ષના કાર્યક્રમો.', '/uploads/social/social-15.jpg', 17, '2026-12-25 12:28:36', '');
INSERT INTO social_events (id, title, event_date, location, description, image, sort_order, created_at, thumbnail) VALUES (16, 'સામાજિક કાર્યક્રમ — સામૂહિક ઉપસ્થિતિ', '2025-2026', 'જામનગર, ગુજરાત', 'શ્રી રામેશ્વર કૃપા પરિવાર દ્વારા સમાજ સેવા, એકતા અને સાંસ્કૃતિક ઉત્કર્ષના કાર્યક્રમો.', '/uploads/social/social-16.jpg', 18, '2026-12-25 12:28:36', '');
INSERT INTO social_events (id, title, event_date, location, description, image, sort_order, created_at, thumbnail) VALUES (17, 'સમાજ સેવા અને સામાજિક એકતા સમારોહ — જામનગર', '2026', 'જામનગર, ગુજરાત', 'શ્રી રામેશ્વર કૃપા પરિવાર દ્વારા સમાજ સેવા અને સાંસ્કૃતિક કાર્યક્રમો.', '/uploads/social/social-17.jpg', 2, '2026-12-25 13:18:49', '');
INSERT INTO social_events (id, title, event_date, location, description, image, sort_order, created_at, thumbnail) VALUES (18, 'સામાજિક આગેવાનો અને વડીલો સાથે વિશેષ ઉપસ્થિતિ', '2026', 'જામનગર, ગુજરાત', 'શ્રી રામેશ્વર કૃપા પરિવાર દ્વારા સમાજ સેવા અને સાંસ્કૃતિક કાર્યક્રમો.', '/uploads/social/social-18.jpg', 5, '2026-12-25 13:18:49', '');
INSERT INTO social_events (id, title, event_date, location, description, image, sort_order, created_at, thumbnail) VALUES (19, 'શ્રી સમસ્ત સતવારા સમાજ — સામાજિક સેવા કાર્યક્રમ', '2026', 'જામનગર, ગુજરાત', 'શ્રી રામેશ્વર કૃપા પરિવાર દ્વારા સમાજ સેવા અને સાંસ્કૃતિક કાર્યક્રમો.', '/uploads/social/social-19.jpg', 19, '2026-12-25 13:18:49', '');

DROP TABLE IF EXISTS reviews;
CREATE TABLE reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      author_name TEXT NOT NULL,
      role_or_location TEXT DEFAULT '',
      rating INTEGER DEFAULT 5,
      quote TEXT NOT NULL,
      sort_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
INSERT INTO reviews (id, author_name, role_or_location, rating, quote, sort_order, created_at) VALUES (1, 'મહેશભાઈ કણજારીયા', 'દરેડ, જામનગર', 5, 'અમે ધ સન ઇન્ડસ્ટ્રિયલમાં શેડ બુક કરાવ્યો હતો. 1995 થી ચાલતો રાઠોડ પરિવારનો વિશ્વાસ અને સમયસર પઝેશન ખરેખર પ્રશંસનીય છે.', 1, '2026-12-25 12:28:36');
INSERT INTO reviews (id, author_name, role_or_location, rating, quote, sort_order, created_at) VALUES (2, 'રાજેશભાઈ પરમાર', 'ગોકુલ નગર, જામનગર', 5, 'રામેશ્વર પ્લાઝા-૨ માં શોરૂમ અને બાંધકામ માટે કોટા સ્ટોન તથા ગ્રેનાઈટ બધું એક જ જગ્યાએ ઉત્તમ ક્વોલિટીમાં મળી ગયું.', 2, '2026-12-25 12:28:37');
INSERT INTO reviews (id, author_name, role_or_location, rating, quote, sort_order, created_at) VALUES (3, 'કિશોરભાઈ સોનગરા', 'મયુર એવન્યુ, જામનગર', 5, 'શ્રી રામેશ્વર બંગ્લોઝમાં ક્લિયર ટાઇટલ દસ્તાવેજ, બેંક લોન અને સબસીડીમાં પૂરો સહયોગ મળ્યો. પરિવાર માટે શ્રેષ્ઠ ઘર મળ્યું.', 3, '2026-12-25 12:28:37');
INSERT INTO reviews (id, author_name, role_or_location, rating, quote, sort_order, created_at) VALUES (4, 'પ્રવિણભાઈ ચાવડા', 'NRI ગ્રાહક (દુબઈ / જામનગર)', 5, 'વિદેશમાં હોવા છતાં પ્લોટની પસંદગીથી લઈને દસ્તાવેજ સુધીની બધી પ્રક્રિયા પારદર્શક રીતે પૂરી કરી આપી.', 4, '2026-12-25 12:28:37');

DROP TABLE IF EXISTS faqs;
CREATE TABLE faqs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      sort_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
INSERT INTO faqs (id, question, answer, sort_order, created_at) VALUES (1, 'શ્રી રામેશ્વર કૃપા કયા પ્રકારના પ્રોજેક્ટ્સ બનાવે છે?', 'અમે 1995 થી જામનગરમાં રહેણાંક બંગ્લોઝ, કોમર્શિયલ શોરૂમ-દુકાનો, ઇન્ડસ્ટ્રિયલ પ્લોટ તથા શેડ તેમજ કોટા સ્ટોન, મારબલ અને ગ્રેનાઈટના વ્યવસાય સાથે જોડાયેલા છીએ.', 1, '2026-12-25 12:28:37');
INSERT INTO faqs (id, question, answer, sort_order, created_at) VALUES (2, 'શું તમારા પ્રોજેક્ટ્સ પર બેંક લોન અને સરકારી સબસીડી ઉપલબ્ધ છે?', 'હા, અમારા રહેણાંક અને કોમર્શિયલ પ્રોજેક્ટ્સ ક્લિયર ટાઇટલ ધરાવે છે અને નિયમ મુજબ બેંક લોન તથા પાત્રતા મુજબ ₹2.67 લાખ સુધીની સરકારી સબસીડીનો લાભ મળે છે.', 2, '2026-12-25 12:28:38');
INSERT INTO faqs (id, question, answer, sort_order, created_at) VALUES (3, 'શું કોટા સ્ટોન, મારબલ અને ગ્રેનાઈટ હોલસેલ ભાવે મળે છે?', 'હા, અમારી પાસે કોટા સ્ટોન, વ્હાઇટ મારબલ અને વિવિધ ગ્રેનાઈટ સ્લેબ ફેક્ટરી/હોલસેલ ભાવે રિટેલ અને બિલ્ડરો માટે ઉપલબ્ધ છે.', 3, '2026-12-25 12:28:38');
INSERT INTO faqs (id, question, answer, sort_order, created_at) VALUES (4, 'સાઇટ વિઝિટ કે પ્રોપર્ટી બુકિંગ માટે કોનો સંપર્ક કરવો?', 'રિયલ એસ્ટેટ માટે જમનભાઈ રાઠોડ (+91 90992 14443), સુભમભાઈ (+91 63555 60403) અથવા વિવેકભાઈ (+91 81601 59613) નો સંપર્ક કરી શકો છો. સ્ટોન/મારબલ માટે ભરતભાઈ (+91 87807 56946) ને કોલ કરો.', 4, '2026-12-25 12:28:38');
INSERT INTO faqs (id, question, answer, sort_order, created_at) VALUES (5, 'શું NRI ગ્રાહકો જામનગરમાં સુરક્ષિત રીતે રોકાણ કરી શકે છે?', 'હા, NRI ગ્રાહકો માટે વિડીયો સાઇટ વિઝિટ, કાયદેસર દસ્તાવેજ અને પાવર ઓફ એટર્ની દ્વારા સરળ રોકાણની સુવિધા ઉપલબ્ધ છે.', 5, '2026-12-25 12:28:38');

DROP TABLE IF EXISTS inquiries;
CREATE TABLE inquiries (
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

DROP TABLE IF EXISTS settings;
CREATE TABLE settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
INSERT INTO settings (key, value) VALUES ('brand_name', 'શ્રી રામેશ્વર કૃપા');
INSERT INTO settings (key, value) VALUES ('brand_since', '1995');
INSERT INTO settings (key, value) VALUES ('address_gu', 'શ્રી રામેશ્વર કૃપા, દ્વારકેશ-5, સાંઢિયા પૂલ પાસે, ગોકુલ નગર, જામનગર, ગુજરાત - 361006');
INSERT INTO settings (key, value) VALUES ('address_en', 'Shree Rameshwar Krupa, Dwarkesh-5, Near Sandhiya Pul, Gokul Nagar, Jamnagar, Gujarat - 361006');
INSERT INTO settings (key, value) VALUES ('primary_phone', '+91 90992 14443');
INSERT INTO settings (key, value) VALUES ('whatsapp_phone', '919099214443');
INSERT INTO settings (key, value) VALUES ('email', 'info@shreerameshwarkrupa.com');
INSERT INTO settings (key, value) VALUES ('compass_image', '/assets/brand/shiva-rameshwar.png');
INSERT INTO settings (key, value) VALUES ('admin_username', 'admin');
INSERT INTO settings (key, value) VALUES ('admin_password_hash', '$2b$10$me5TTklwwtTBCLxRoxk.1.3JRQVrREdOeDqRDo7VtNTQU2Rpf0jki');
INSERT INTO settings (key, value) VALUES ('hero_image', '/uploads/office/rameshwar-avenue.jpg');

