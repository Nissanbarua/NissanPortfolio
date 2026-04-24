import mongoose, { Schema, Document } from 'mongoose';

export interface IFooter extends Document {
  copyrightText: string;
  socialLinks: { platform: string; url: string }[];
}

const FooterSchema: Schema = new Schema({
  copyrightText: { type: String, required: true },
  socialLinks: [
    {
      platform: { type: String, required: true },
      url: { type: String, required: true },
    },
  ],
}, { timestamps: true });

export default mongoose.model<IFooter>('Footer', FooterSchema);
