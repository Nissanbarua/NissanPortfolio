import Project, { IProject } from '../models/Project.model';

export const getAllProjects = async () => {
  return await Project.find().sort({ createdAt: -1 });
};

export const createProject = async (data: IProject) => {
  return await Project.create(data);
};

export const updateProject = async (id: string, data: Partial<IProject>) => {
  return await Project.findByIdAndUpdate(id, data, { new: true });
};

export const deleteProject = async (id: string) => {
  return await Project.findByIdAndDelete(id);
};
