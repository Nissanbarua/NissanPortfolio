import { Request, Response, NextFunction } from 'express';
import * as studyService from '../services/study.service';

export const getStudies = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await studyService.getAllStudies();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const createStudy = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await studyService.createStudy(req.body);
    res.status(201).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const updateStudy = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await studyService.updateStudy(req.params.id as string, req.body);
    if (!data) return res.status(404).json({ success: false, message: 'Study not found' });
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const deleteStudy = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await studyService.deleteStudy(req.params.id as string);
    if (!data) return res.status(404).json({ success: false, message: 'Study not found' });
    res.json({ success: true, message: 'Study deleted' });
  } catch (error) {
    next(error);
  }
};
