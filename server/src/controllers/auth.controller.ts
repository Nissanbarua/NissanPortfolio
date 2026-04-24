import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.model';

export const login = async (req: Request, res: Response, next: NextFunction) => {
  const { email, password } = req.body;
  try {
    const admin = await Admin.findOne({ email });
    if (admin && (await admin.comparePassword(password))) {
      const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET || 'secret', {
        expiresIn: '30d',
      });
      res.json({
        success: true,
        data: {
          _id: admin._id,
          email: admin.email,
          token,
        },
      });
    } else {
      res.status(401).json({ success: false, message: 'Invalid email or password' });
    }
  } catch (error) {
    next(error);
  }
};

// For initial setup, we can have a register but we'll hide it or just provide a script
export const register = async (req: Request, res: Response, next: NextFunction) => {
  const { email, password } = req.body;
  try {
    const adminExists = await Admin.findOne({ email });
    if (adminExists) return res.status(400).json({ success: false, message: 'Admin already exists' });
    
    const bcrypt = require('bcryptjs');
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);
    
    const admin = await Admin.create({ email, passwordHash });
    res.status(201).json({ success: true, data: { _id: admin._id, email: admin.email } });
  } catch (error) {
    next(error);
  }
};
