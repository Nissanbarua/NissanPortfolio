import axios from 'axios';
import type { Introduction, Study, Experience, Project, Header, Footer, ApiResponse } from '../types';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Introduction
export const getIntroduction = () => API.get<ApiResponse<Introduction>>('/introduction');
export const updateIntroduction = (data: Partial<Introduction>) => API.put<ApiResponse<Introduction>>('/introduction', data);

// Study
export const getStudies = () => API.get<ApiResponse<Study[]>>('/study');
export const createStudy = (data: Omit<Study, '_id'>) => API.post<ApiResponse<Study>>('/study', data);
export const updateStudy = (id: string, data: Partial<Study>) => API.put<ApiResponse<Study>>(`/study/${id}`, data);
export const deleteStudy = (id: string) => API.delete<ApiResponse<null>>(`/study/${id}`);

// Experience
export const getExperiences = () => API.get<ApiResponse<Experience[]>>('/experience');
export const createExperience = (data: Omit<Experience, '_id'>) => API.post<ApiResponse<Experience>>('/experience', data);
export const updateExperience = (id: string, data: Partial<Experience>) => API.put<ApiResponse<Experience>>(`/experience/${id}`, data);
export const deleteExperience = (id: string) => API.delete<ApiResponse<null>>(`/experience/${id}`);

// Projects
export const getProjects = () => API.get<ApiResponse<Project[]>>('/projects');
export const createProject = (data: Omit<Project, '_id'>) => API.post<ApiResponse<Project>>('/projects', data);
export const updateProject = (id: string, data: Partial<Project>) => API.put<ApiResponse<Project>>(`/projects/${id}`, data);
export const deleteProject = (id: string) => API.delete<ApiResponse<null>>(`/projects/${id}`);

// Header
export const getHeader = () => API.get<ApiResponse<Header>>('/header');
export const updateHeader = (data: Partial<Header>) => API.put<ApiResponse<Header>>('/header', data);

// Footer
export const getFooter = () => API.get<ApiResponse<Footer>>('/footer');
export const updateFooter = (data: Partial<Footer>) => API.put<ApiResponse<Footer>>('/footer', data);

// Auth
export const loginAdmin = (email: string, password: string) =>
  API.post<ApiResponse<{ token: string; email: string }>>('/auth/login', { email, password });

export const registerAdmin = (email: string, password: string) =>
  API.post('/auth/register', { email, password });
