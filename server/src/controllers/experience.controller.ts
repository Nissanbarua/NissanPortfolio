import { Request, Response, NextFunction } from 'express';
import * as experienceService from '../services/experience.service';

export const getExperiences = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await experienceService.getAllExperiences();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const createExperience = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await experienceService.createExperience(req.body);
    res.status(201).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const updateExperience = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await experienceService.updateExperience(req.params.id as string, req.body);
    if (!data) return res.status(404).json({ success: false, message: 'Experience not found' });
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const deleteExperience = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await experienceService.deleteExperience(req.params.id as string);
    if (!data) return res.status(404).json({ success: false, message: 'Experience not found' });
    res.json({ success: true, message: 'Experience deleted' });
  } catch (error) {
    next(error);
  }
};
