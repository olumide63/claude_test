import React, { useState, useEffect } from 'react'
import { Project } from '../types'
import { projectsAPI } from '../services/api'

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    projectsAPI.getProjects()
      .then(res => setProjects(res.data))
      .catch(err => console.error('Failed to fetch projects:', err))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <section id="projects" className="section bg-dark-card">
        <div className="container">
          <h2 className="text-4xl font-bold mb-12 gradient-text">Projects</h2>
          <p className="text-gray-400">Loading projects...</p>
        </div>
      </section>
    )
  }

  return (
    <section id="projects" className="section bg-dark-card">
      <div className="container">
        <h2 className="text-4xl font-bold mb-12 gradient-text">Featured Projects</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(project => (
            <div
              key={project.id}
              className="bg-dark-bg border border-dark-border rounded-lg overflow-hidden hover:border-accent-cyan transition-all duration-300"
            >
              {project.image_url && (
                <img
                  src={project.image_url}
                  alt={project.name}
                  className="w-full h-48 object-cover"
                />
              )}

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{project.name}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.split(',').map(tech => (
                    <span
                      key={tech}
                      className="text-xs bg-dark-card text-accent-cyan px-2 py-1 rounded"
                    >
                      {tech.trim()}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary flex-1 text-center text-sm"
                  >
                    View Live
                  </a>
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary flex-1 text-center text-sm"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {projects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">No projects yet. Check back soon!</p>
          </div>
        )}
      </div>
    </section>
  )
}
