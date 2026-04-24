import { Request, Response, NextFunction } from 'express';
import * as footerService from '../services/footer.service';

export const getFooter = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await footerService.getFooter();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const updateFooter = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await footerService.updateFooter(req.body);
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};
