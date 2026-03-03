import axios from 'axios'
import { BlogPost, Project, Skill, ContactSubmission, AuthResponse } from '../types'

const API_URL = import.meta.env.REACT_APP_API_URL || 'http://localhost:8000/api'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Blog endpoints
export const blogAPI = {
  getPosts: (published_only: boolean = true, skip: number = 0, limit: number = 10) =>
    api.get<BlogPost[]>('', {
      params: { published_only, skip, limit },
      baseURL: `${API_URL}/blog`,
    }),

  getPost: (slug: string) =>
    api.get<BlogPost>(`${slug}`, { baseURL: `${API_URL}/blog` }),

  createPost: (post: Partial<BlogPost>) =>
    api.post<BlogPost>('', post, { baseURL: `${API_URL}/blog` }),

  updatePost: (id: number, post: Partial<BlogPost>) =>
    api.put<BlogPost>(`${id}`, post, { baseURL: `${API_URL}/blog` }),

  deletePost: (id: number) =>
    api.delete(`${id}`, { baseURL: `${API_URL}/blog` }),
}

// Projects endpoints
export const projectsAPI = {
  getProjects: (featured_only: boolean = false) =>
    api.get<Project[]>('', {
      params: { featured_only },
      baseURL: `${API_URL}/projects`,
    }),

  getProject: (id: number) =>
    api.get<Project>(`${id}`, { baseURL: `${API_URL}/projects` }),

  createProject: (project: Partial<Project>) =>
    api.post<Project>('', project, { baseURL: `${API_URL}/projects` }),

  updateProject: (id: number, project: Partial<Project>) =>
    api.put<Project>(`${id}`, project, { baseURL: `${API_URL}/projects` }),

  deleteProject: (id: number) =>
    api.delete(`${id}`, { baseURL: `${API_URL}/projects` }),
}

// Skills endpoints
export const skillsAPI = {
  getSkills: (category?: string) =>
    api.get<Skill[]>('', {
      params: { category },
      baseURL: `${API_URL}/skills`,
    }),

  getCategories: () =>
    api.get<string[]>('categories', { baseURL: `${API_URL}/skills` }),

  createSkill: (skill: Partial<Skill>) =>
    api.post<Skill>('', skill, { baseURL: `${API_URL}/skills` }),

  updateSkill: (id: number, skill: Partial<Skill>) =>
    api.put<Skill>(`${id}`, skill, { baseURL: `${API_URL}/skills` }),

  deleteSkill: (id: number) =>
    api.delete(`${id}`, { baseURL: `${API_URL}/skills` }),
}

// Contact endpoints
export const contactAPI = {
  submit: (data: { name: string; email: string; subject: string; message: string }) =>
    api.post<ContactSubmission>('', data, { baseURL: `${API_URL}/contact` }),

  getSubmissions: () =>
    api.get<ContactSubmission[]>('', { baseURL: `${API_URL}/contact` }),

  markAsRead: (id: number) =>
    api.put(`${id}/read`, {}, { baseURL: `${API_URL}/contact` }),

  delete: (id: number) =>
    api.delete(`${id}`, { baseURL: `${API_URL}/contact` }),
}

// Admin endpoints
export const adminAPI = {
  register: (email: string, password: string) =>
    api.post<AuthResponse>('register', { email, password }, { baseURL: `${API_URL}/admin` }),

  login: (email: string, password: string) =>
    api.post<AuthResponse>('login', {}, {
      baseURL: `${API_URL}/admin`,
      headers: {
        Authorization: `Bearer ${email}:${password}`,
      },
    }),

  getCurrentUser: () =>
    api.get('me', { baseURL: `${API_URL}/admin` }),

  changePassword: (oldPassword: string, newPassword: string) =>
    api.post('change-password', { old_password: oldPassword, new_password: newPassword }, {
      baseURL: `${API_URL}/admin`,
    }),

  syncGithub: () =>
    api.post('sync-github', {}, { baseURL: `${API_URL}/admin` }),
}

export default api
