import Study, { IStudy } from '../models/Study.model';

export const getAllStudies = async () => {
  return await Study.find().sort({ startYear: -1 });
};

export const createStudy = async (data: IStudy) => {
  return await Study.create(data);
};

export const updateStudy = async (id: string, data: Partial<IStudy>) => {
  return await Study.findByIdAndUpdate(id, data, { new: true });
};

export const deleteStudy = async (id: string) => {
  return await Study.findByIdAndDelete(id);
};
