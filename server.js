import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { CATALOG_VERSION, ICAN_DEFAULT_CATALOG } from './shared/icanSeedData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
try {
  process.loadEnvFile?.(path.join(__dirname, '.env'));
} catch (err) {
  if (err?.code !== 'ENOENT') throw err;
}

const firebaseConfigPath = path.join(__dirname, 'firebase-applet-config.json');
const firebaseConfig = JSON.parse(fs.readFileSync(firebaseConfigPath, 'utf8'));

const adminApp =
  getApps().length > 0
    ? getApps()[0]
    : initializeApp({
        projectId: firebaseConfig.projectId,
      });

const adminDb = getFirestore(adminApp, firebaseConfig.firestoreDatabaseId);
const adminAuth = getAuth(adminApp);

const app = express();
app.use(express.json({ limit: '32kb' }));

const LEGACY_STATUS = {
  INVALID_REQUEST: 400,
  REQUEST_DENIED: 403,
  NOT_FOUND: 404,
  DATA_NOT_AVAILABLE: 404,
  OVER_DAILY_LIMIT: 429,
  OVER_QUERY_LIMIT: 429,
};

let catalogEnsurePromise = null;

async function ensureAndReadCatalog() {
  const colRef = adminDb.collection('site_catalog');
  const snapshot = await colRef.limit(20).get();
  const docsByKey = new Map();
  snapshot.forEach((docSnap) => {
    docsByKey.set(docSnap.id, docSnap.data());
  });

  const entries = Object.entries(ICAN_DEFAULT_CATALOG);
  const needsSeed = entries.some(([key]) => {
    const existing = docsByKey.get(key);
    return !existing || existing.version !== CATALOG_VERSION || typeof existing.payloadJson !== 'string';
  });

  if (needsSeed) {
    const batch = adminDb.batch();
    for (const [sectionKey, payload] of entries) {
      const existing = docsByKey.get(sectionKey);
      if (!existing || existing.version !== CATALOG_VERSION) {
        batch.set(colRef.doc(sectionKey), {
          sectionKey,
          version: CATALOG_VERSION,
          title: `ICAN ${sectionKey} module`,
          payloadJson: JSON.stringify(payload),
        });
      }
    }
    await batch.commit();
    const refreshed = await colRef.limit(20).get();
    docsByKey.clear();
    refreshed.forEach((docSnap) => {
      docsByKey.set(docSnap.id, docSnap.data());
    });
  }

  const assembled = {};
  for (const [sectionKey, fallbackValue] of entries) {
    const stored = docsByKey.get(sectionKey);
    if (stored && typeof stored.payloadJson === 'string') {
      try {
        assembled[sectionKey] = JSON.parse(stored.payloadJson);
      } catch {
        assembled[sectionKey] = fallbackValue;
      }
    } else {
      assembled[sectionKey] = fallbackValue;
    }
  }
  return assembled;
}

app.get('/api/catalog', async (_req, res) => {
  try {
    if (!catalogEnsurePromise) {
      catalogEnsurePromise = ensureAndReadCatalog().finally(() => {
        catalogEnsurePromise = null;
      });
    }
    const catalog = await catalogEnsurePromise;
    return res.status(200).json({ version: CATALOG_VERSION, source: 'firestore', catalog });
  } catch (err) {
    console.error('Catalog read warning:', err instanceof Error ? err.message : String(err));
    return res.status(200).json({ version: CATALOG_VERSION, source: 'default', catalog: ICAN_DEFAULT_CATALOG });
  }
});

app.get('/api/account/summary', async (req, res) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) {
    return res.status(401).json({ error: 'Missing Authorization Bearer ID token.' });
  }
  try {
    const decoded = await adminAuth.verifyIdToken(token);
    const uid = decoded.uid;
    const [appsSnap, inqSnap] = await Promise.all([
      adminDb.collection('admission_applications').where('ownerId', '==', uid).limit(20).get(),
      adminDb.collection('contact_inquiries').where('ownerId', '==', uid).limit(20).get(),
    ]);
    return res.status(200).json({
      uid,
      applicationsCount: appsSnap.size,
      inquiriesCount: inqSnap.size,
    });
  } catch {
    return res.status(401).json({ error: 'Invalid or expired authentication token.' });
  }
});

const distDir = path.join(__dirname, 'dist');
app.use(express.static(distDir));
app.use((req, res, next) => {
  if (req.method !== 'GET' || req.path.startsWith('/api/')) {
    return next();
  }
  return res.sendFile(path.join(distDir, 'index.html'), (err) => err && next());
});

const portArg = process.argv.find((a) => a.startsWith('--port='))?.split('=')[1];
const port = Number(process.env.PORT || portArg) || 8080;
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

app.listen(port, host, () => {
  console.log(`ICAN server listening on http://localhost:${port}`);
});
