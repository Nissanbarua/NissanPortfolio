import mongoose, { Schema, Document } from 'mongoose';

export interface IIntroduction extends Document {
  name: string;
  tagline: string;
  bio: string;
  avatarUrl: string;
  socialLinks: { platform: string; url: string }[];
  resumeUrl: string;
}

const IntroductionSchema: Schema = new Schema({
  name: { type: String, required: true },
  tagline: { type: String, required: true },
  bio: { type: String, required: true },
  avatarUrl: { type: String, required: true },
  socialLinks: [
    {
      platform: { type: String, required: true },
      url: { type: String, required: true },
    },
  ],
  resumeUrl: { type: String, required: true },
}, { timestamps: true });

export default mongoose.model<IIntroduction>('Introduction', IntroductionSchema);
