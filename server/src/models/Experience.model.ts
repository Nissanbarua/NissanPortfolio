import mongoose, { Schema, Document } from 'mongoose';

export interface IExperience extends Document {
  company: string;
  role: string;
  startDate: Date;
  endDate: Date | null;
  description: string;
  technologies: string[];
  logoUrl: string;
}

const ExperienceSchema: Schema = new Schema({
  company: { type: String, required: true },
  role: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, default: null },
  description: { type: String, required: true },
  technologies: [{ type: String }],
  logoUrl: { type: String, required: true },
}, { timestamps: true });

export default mongoose.model<IExperience>('Experience', ExperienceSchema);
