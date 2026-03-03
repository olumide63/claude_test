import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BlogPost } from '../types'
import { blogAPI } from '../services/api'

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    blogAPI.getPosts(true, 0, 6)
      .then(res => setPosts(res.data))
      .catch(err => console.error('Failed to fetch blog posts:', err))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <section id="blog" className="section bg-dark-card">
        <div className="container">
          <h2 className="text-4xl font-bold mb-12 gradient-text">Latest Articles</h2>
          <p className="text-gray-400">Loading articles...</p>
        </div>
      </section>
    )
  }

  return (
    <section id="blog" className="section bg-dark-card">
      <div className="container">
        <h2 className="text-4xl font-bold mb-12 gradient-text">Latest Articles</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {posts.map(post => (
            <article
              key={post.id}
              className="bg-dark-bg border border-dark-border rounded-lg overflow-hidden hover:border-accent-cyan transition-colors"
            >
              {post.featured_image && (
                <img
                  src={post.featured_image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
              )}

              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold">{post.title}</h3>
                  <span className="text-xs text-gray-400">
                    {new Date(post.created_at).toLocaleDateString()}
                  </span>
                </div>

                <p className="text-gray-400 mb-4">{post.excerpt}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.split(',').map(tag => (
                    <span
                      key={tag}
                      className="text-xs bg-dark-card text-accent-cyan px-2 py-1 rounded"
                    >
                      {tag.trim()}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between items-center">
                  <Link
                    to={`/blog/${post.slug}`}
                    className="text-accent-cyan hover:text-accent-blue font-medium"
                  >
                    Read More →
                  </Link>
                  <span className="text-xs text-gray-400">{post.view_count} views</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {posts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">No articles yet. Check back soon!</p>
          </div>
        )}

        <div className="text-center">
          <Link to="/blog" className="btn-primary">
            View All Articles
          </Link>
        </div>
      </div>
    </section>
  )
}
