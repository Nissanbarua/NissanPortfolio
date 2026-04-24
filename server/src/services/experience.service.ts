import Experience, { IExperience } from '../models/Experience.model';

export const getAllExperiences = async () => {
  return await Experience.find().sort({ startDate: -1 });
};

export const createExperience = async (data: IExperience) => {
  return await Experience.create(data);
};

export const updateExperience = async (id: string, data: Partial<IExperience>) => {
  return await Experience.findByIdAndUpdate(id, data, { new: true });
};

export const deleteExperience = async (id: string) => {
  return await Experience.findByIdAndDelete(id);
};
