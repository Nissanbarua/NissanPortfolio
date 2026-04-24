import { Request, Response, NextFunction } from 'express';
import * as headerService from '../services/header.service';

export const getHeader = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await headerService.getHeader();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const updateHeader = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await headerService.updateHeader(req.body);
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};
