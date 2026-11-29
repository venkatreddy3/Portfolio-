// Replaces all portfolio content in MongoDB with the data in seedData.js.
// Usage (from the server folder): npm run reseed
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { reseedAllData } from './seedData.js';

dotenv.config();

await connectDB();
await reseedAllData();
console.log('[Seed] Done.');
await mongoose.disconnect();
