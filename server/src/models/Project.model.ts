import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  title: string;
  description: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  thumbnailUrl: string;
  featured: boolean;
}

const ProjectSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  techStack: [{ type: String }],
  liveUrl: { type: String, required: true },
  githubUrl: { type: String, required: true },
  thumbnailUrl: { type: String, required: true },
  featured: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model<IProject>('Project', ProjectSchema);
