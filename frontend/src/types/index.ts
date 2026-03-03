export interface BlogPost {
  id: number
  title: string
  slug: string
  excerpt: string
  content: string
  featured_image?: string
  tags: string
  published: boolean
  view_count: number
  created_at: string
  updated_at: string
  published_at?: string
}

export interface Skill {
  id: number
  name: string
  category: string
  proficiency: number
  description?: string
  display_order: number
}

export interface Project {
  id: number
  name: string
  description: string
  url: string
  github_url?: string
  image_url?: string
  technologies: string
  featured: boolean
  display_order: number
  created_at: string
  updated_at: string
}

export interface ContactSubmission {
  id: number
  name: string
  email: string
  subject: string
  message: string
  read: boolean
  created_at: string
}

export interface User {
  id: number
  email: string
  is_active: boolean
}

export interface AuthResponse {
  access_token: string
  token_type: string
}
