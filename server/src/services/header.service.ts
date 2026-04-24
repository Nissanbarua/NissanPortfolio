import Header, { IHeader } from '../models/Header.model';

export const getHeader = async () => {
  return await Header.findOne();
};

export const updateHeader = async (data: Partial<IHeader>) => {
  let header = await Header.findOne();
  if (header) {
    Object.assign(header, data);
    return await header.save();
  } else {
    return await Header.create(data);
  }
};
