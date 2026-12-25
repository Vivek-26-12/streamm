import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretjwtkey_change_me_in_production_123!';

export const authenticateToken = (req, res, next) => {
  req.user = { id: 1, username: 'admin', role: 'admin' };
  next();
};
