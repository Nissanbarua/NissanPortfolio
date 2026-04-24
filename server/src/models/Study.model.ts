import mongoose, { Schema, Document } from 'mongoose';

export interface IStudy extends Document {
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startYear: number;
  endYear: number;
  description: string;
  logoUrl: string;
}

const StudySchema: Schema = new Schema({
  institution: { type: String, required: true },
  degree: { type: String, required: true },
  fieldOfStudy: { type: String, required: true },
  startYear: { type: Number, required: true },
  endYear: { type: Number, required: true },
  description: { type: String, required: true },
  logoUrl: { type: String, required: true },
}, { timestamps: true });

export default mongoose.model<IStudy>('Study', StudySchema);
