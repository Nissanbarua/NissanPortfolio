import Footer, { IFooter } from '../models/Footer.model';

export const getFooter = async () => {
  return await Footer.findOne();
};

export const updateFooter = async (data: Partial<IFooter>) => {
  let footer = await Footer.findOne();
  if (footer) {
    Object.assign(footer, data);
    return await footer.save();
  } else {
    return await Footer.create(data);
  }
};
