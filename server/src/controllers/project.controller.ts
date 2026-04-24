import { Request, Response, NextFunction } from 'express';
import * as projectService from '../services/project.service';

export const getProjects = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await projectService.getAllProjects();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const createProject = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await projectService.createProject(req.body);
    res.status(201).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const updateProject = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await projectService.updateProject(req.params.id as string, req.body);
    if (!data) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const deleteProject = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await projectService.deleteProject(req.params.id as string);
    if (!data) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, message: 'Project deleted' });
  } catch (error) {
    next(error);
  }
};
