import React, { useState, useEffect } from 'react'
import { Skill } from '../types'
import { skillsAPI } from '../services/api'

export default function Skills() {
  const [skills, setSkills] = useState<Skill[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      skillsAPI.getSkills(),
      skillsAPI.getCategories()
    ])
      .then(([skillsRes, categoriesRes]) => {
        setSkills(skillsRes.data)
        setCategories(categoriesRes.data)
      })
      .catch(err => console.error('Failed to fetch skills:', err))
      .finally(() => setLoading(false))
  }, [])

  const filteredSkills = selectedCategory
    ? skills.filter(s => s.category === selectedCategory)
    : skills

  if (loading) {
    return (
      <section id="skills" className="section bg-dark-bg">
        <div className="container">
          <h2 className="text-4xl font-bold mb-12 gradient-text">Skills</h2>
          <p className="text-gray-400">Loading skills...</p>
        </div>
      </section>
    )
  }

  return (
    <section id="skills" className="section bg-dark-bg">
      <div className="container">
        <h2 className="text-4xl font-bold mb-12 gradient-text">Skills & Expertise</h2>

        <div className="flex flex-wrap gap-3 mb-12">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              selectedCategory === null
                ? 'bg-accent-cyan text-dark-bg'
                : 'bg-dark-card border border-dark-border hover:border-accent-cyan'
            }`}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-accent-cyan text-dark-bg'
                  : 'bg-dark-card border border-dark-border hover:border-accent-cyan'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map(skill => (
            <div
              key={skill.id}
              className="bg-dark-card border border-dark-border rounded-lg p-6 hover:border-accent-cyan transition-colors"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold">{skill.name}</h3>
                <span className="text-xs bg-accent-cyan text-dark-bg px-2 py-1 rounded">
                  {skill.category}
                </span>
              </div>

              {skill.description && (
                <p className="text-gray-400 text-sm mb-4">{skill.description}</p>
              )}

              <div className="mb-2 flex justify-between items-center">
                <span className="text-sm text-gray-400">Proficiency</span>
                <span className="text-sm font-bold text-accent-cyan">{skill.proficiency}/5</span>
              </div>

              <div className="w-full bg-dark-bg rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-accent-cyan to-accent-blue h-2 rounded-full"
                  style={{ width: `${(skill.proficiency / 5) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">No skills in this category</p>
          </div>
        )}
      </div>
    </section>
  )
}
