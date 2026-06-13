import bcrypt from 'bcrypt';

export async function hashPassword(password) {
  return await bcrypt.hash(password, 12);
}

export async function comparePassword(input, hash) {
  return await bcrypt.compare(input, hash);
}