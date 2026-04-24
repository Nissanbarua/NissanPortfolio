import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db';
import { errorHandler } from './middlewares/error.middleware';

// Routes
import introRoutes from './routes/introduction.routes';
import studyRoutes from './routes/study.routes';
import experienceRoutes from './routes/experience.routes';
import projectRoutes from './routes/project.routes';
import authRoutes from './routes/auth.routes';
import headerRoutes from './routes/header.routes';
import footerRoutes from './routes/footer.routes';

dotenv.config();

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/introduction', introRoutes);
app.use('/api/study', studyRoutes);
app.use('/api/experience', experienceRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/header', headerRoutes);
app.use('/api/footer', footerRoutes);

// Error Handling
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
