import { Request, Response, NextFunction } from 'express';
import * as introService from '../services/introduction.service';

export const getIntroduction = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await introService.getIntroduction();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const updateIntroduction = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await introService.updateIntroduction(req.body);
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};
