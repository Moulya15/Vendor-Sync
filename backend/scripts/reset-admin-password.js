/**
 * Reset admin password so you can log in as admin.
 * Run from backend folder: node scripts/reset-admin-password.js
 *
 * Sets email: admin@vendorsync.com, password: admin123456, role: admin
 * If no user with that email exists, creates one.
 */
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';


const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load .env from backend folder
dotenv.config({ path: path.join(__dirname, '..', '.env') });

import mongoose from 'mongoose';
import User from '../models/User.js';

const ADMIN_EMAIL = 'admin@vendorsync.com';
const ADMIN_PASSWORD = 'admin123456';

async function resetAdmin() {
  try {
    const uri = process.env.MONGO_URI || process.env.MONGODB_URI;
    if (!uri) {
      console.error('Missing MONGO_URI or MONGODB_URI in .env');
      process.exit(1);
    }

    await mongoose.connect(uri);
    console.log('Connected to MongoDB');

    let admin = await User.findOne({ email: ADMIN_EMAIL });

    if (!admin) {
      admin = await User.create({
        name: 'System Administrator',
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
        role: 'admin',
        isApproved: true,
      });
      console.log('Admin user created.');
    } else {
      admin.role = 'admin';
      admin.isApproved = true;
      admin.password = ADMIN_PASSWORD; // pre-save hook will hash it
      await admin.save();
      console.log('Admin password and role updated.');
    }

    console.log('\nYou can now log in as admin:');
    console.log('  Email:    ', ADMIN_EMAIL);
    console.log('  Password: ', ADMIN_PASSWORD);
    console.log('\nThen go to: Pending Vendors to approve your vendor account.\n');
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

resetAdmin();
