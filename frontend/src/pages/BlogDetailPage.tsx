import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { BlogPost } from '../types'
import { blogAPI } from '../services/api'

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const [post, setPost] = useState<BlogPost | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!slug) return

    blogAPI.getPost(slug)
      .then(res => setPost(res.data))
      .catch(err => console.error('Failed to fetch blog post:', err))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return (
      <div className="container py-20">
        <p className="text-gray-400">Loading article...</p>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="container py-20">
        <p className="text-gray-400">Article not found</p>
        <Link to="/#blog" className="text-accent-cyan hover:text-accent-blue">
          Back to Blog
        </Link>
      </div>
    )
  }

  return (
    <article className="min-h-screen py-12">
      {post.featured_image && (
        <div className="w-full h-96 object-cover mb-8">
          <img
            src={post.featured_image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="container max-w-3xl">
        <Link to="/#blog" className="text-accent-cyan hover:text-accent-blue mb-8 block">
          ← Back to Articles
        </Link>

        <header className="mb-12">
          <h1 className="text-5xl font-bold mb-4">{post.title}</h1>

          <div className="flex flex-wrap gap-4 items-center text-gray-400 mb-4">
            <time dateTime={post.created_at}>
              {new Date(post.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </time>
            <span>•</span>
            <span>{post.view_count} views</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {post.tags.split(',').map(tag => (
              <span
                key={tag}
                className="text-sm bg-dark-card text-accent-cyan px-3 py-1 rounded"
              >
                {tag.trim()}
              </span>
            ))}
          </div>
        </header>

        <div className="prose prose-invert max-w-none">
          <div className="text-lg text-gray-400 leading-relaxed whitespace-pre-wrap">
            {post.content}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-dark-border">
          <h3 className="text-2xl font-bold mb-4">Share this article</h3>
          <div className="flex gap-4">
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title + ' - ' + window.location.href)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-cyan hover:text-accent-blue"
            >
              Twitter
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-cyan hover:text-accent-blue"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}
