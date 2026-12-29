import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Admin } from '../models/Admin.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const login = asyncHandler(async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');

  const admin = await Admin.findOne({ email });
  if (!admin) {
    throw new AppError('Invalid email or password.', 401);
  }

  const matches = await bcrypt.compare(password, admin.passwordHash);
  if (!matches) {
    throw new AppError('Invalid email or password.', 401);
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new AppError('Server JWT configuration missing.', 500);
  }

  const token = jwt.sign({ sub: admin._id.toString(), email: admin.email }, secret, {
    expiresIn: '7d',
  });

  res.json({
    success: true,
    data: {
      token,
      admin: {
        id: admin._id,
        email: admin.email,
      },
    },
  });
});

export const getMe = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: {
      id: req.admin._id,
      email: req.admin.email,
    },
  });
});
