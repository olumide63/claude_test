import React from 'react'

export default function Hero() {
  return (
    <section className="section min-h-screen flex items-center bg-gradient-to-br from-dark-bg via-dark-card to-dark-bg">
      <div className="container">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="gradient-text">SRE Engineer</span>
            <br />
            <span className="text-white">DevOps & Cloud Architecture</span>
          </h1>

          <p className="text-xl text-gray-400 mb-8">
            Building resilient, scalable infrastructure. Passionate about Kubernetes, microservices,
            and cloud-native technologies. Let's talk about infrastructure as code and automation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#projects" className="btn-primary text-center">
              View My Work
            </a>
            <a href="#contact" className="btn-secondary text-center border border-accent-cyan">
              Get In Touch
            </a>
          </div>

          <div className="mt-16 flex flex-wrap gap-4">
            <div className="bg-dark-card border border-dark-border rounded-lg px-4 py-2">
              <span className="text-accent-cyan">Kubernetes</span>
            </div>
            <div className="bg-dark-card border border-dark-border rounded-lg px-4 py-2">
              <span className="text-accent-cyan">AWS</span>
            </div>
            <div className="bg-dark-card border border-dark-border rounded-lg px-4 py-2">
              <span className="text-accent-cyan">Docker</span>
            </div>
            <div className="bg-dark-card border border-dark-border rounded-lg px-4 py-2">
              <span className="text-accent-cyan">CI/CD</span>
            </div>
            <div className="bg-dark-card border border-dark-border rounded-lg px-4 py-2">
              <span className="text-accent-cyan">Terraform</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
