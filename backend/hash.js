import bcrypt from 'bcryptjs';

async function generateHash() {
  const hash = await bcrypt.hash('admin123456', 12);
  console.log(hash);
}

generateHash();
