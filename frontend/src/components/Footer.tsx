import React from 'react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark-card border-t border-dark-border mt-20">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold gradient-text mb-4">SRE Portfolio</h3>
            <p className="text-gray-400">
              Showcasing cloud-native infrastructure and DevOps expertise.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#about" className="hover:text-accent-cyan">About</a></li>
              <li><a href="#projects" className="hover:text-accent-cyan">Projects</a></li>
              <li><a href="#skills" className="hover:text-accent-cyan">Skills</a></li>
              <li><a href="#blog" className="hover:text-accent-cyan">Blog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Connect</h4>
            <div className="flex gap-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer"
                 className="text-gray-400 hover:text-accent-cyan">
                GitHub
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                 className="text-gray-400 hover:text-accent-cyan">
                LinkedIn
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                 className="text-gray-400 hover:text-accent-cyan">
                Twitter
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-dark-border pt-8 text-center text-gray-400">
          <p>&copy; {currentYear} SRE Portfolio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
