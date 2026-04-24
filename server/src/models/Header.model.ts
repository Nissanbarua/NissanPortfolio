import mongoose, { Schema, Document } from 'mongoose';

export interface IHeader extends Document {
  logoText: string;
  navLinks: { label: string; href: string }[];
}

const HeaderSchema: Schema = new Schema({
  logoText: { type: String, required: true },
  navLinks: [
    {
      label: { type: String, required: true },
      href: { type: String, required: true },
    },
  ],
}, { timestamps: true });

export default mongoose.model<IHeader>('Header', HeaderSchema);
