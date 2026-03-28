//middleware
//routing
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import authRoutes from './routes/authRoutes.js';
import admin from 'firebase-admin';
const app = express();
import cors from 'cors';
import cookieParser from 'cookie-parser';
import CartRoutes from './routes/cartRoutes.js';
import productRoutes from './routes/product.js';
import connectMongodb from './config/db.js';

import Product from './models/product.js';

app.use(cookieParser());
app.use(express.json({ limit: '10mb' }));

app.use(
  cors({
    credentials: true,
    origin: ['http://localhost:5173', 'http://localhost:5174'],
  })
);

connectMongodb();

import fs from 'fs';
import path from 'path';

// Load Firebase Service Account
let serviceAccount;
try {
  const serviceAccountPath = path.resolve(
    'midnight-cafe-4a4b3-firebase-adminsdk-fbsvc-03bcc4d3c2.json'
  );
  if (fs.existsSync(serviceAccountPath)) {
    const fileContent = fs.readFileSync(serviceAccountPath, 'utf8');
    serviceAccount = JSON.parse(fileContent);
  }
} catch (error) {
  console.warn('Could not load serviceAccountKey.json:', error.message);
}

if (serviceAccount && serviceAccount.project_id) {
  try {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
    console.log('Firebase Admin initialized successfully from JSON file');
  } catch (err) {
    console.warn('WARNING: Firebase Admin init failed:', err.message);
  }
} else {
  console.warn(
    'WARNING: Firebase Admin not initialized - missing serviceAccount. Google Sign-In will not work.'
  );
}

app.use('/api/auth', authRoutes);
app.use('/api', CartRoutes);
app.use('/api', productRoutes);

//health check
app.get('/health', (req, res) => {
  res.send('server is running');
});

export default app;

