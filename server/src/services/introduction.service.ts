import Introduction, { IIntroduction } from '../models/Introduction.model';

export const getIntroduction = async () => {
  return await Introduction.findOne();
};

export const updateIntroduction = async (data: Partial<IIntroduction>) => {
  let intro = await Introduction.findOne();
  if (intro) {
    Object.assign(intro, data);
    return await intro.save();
  } else {
    return await Introduction.create(data);
  }
};
