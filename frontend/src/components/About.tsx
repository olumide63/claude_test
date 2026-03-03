import React from 'react'

export default function About() {
  return (
    <section id="about" className="section bg-dark-bg">
      <div className="container">
        <h2 className="text-4xl font-bold mb-12 gradient-text">About Me</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <p className="text-lg text-gray-400 mb-6 leading-relaxed">
              I'm a Site Reliability Engineer with a passion for building robust, scalable infrastructure.
              With several years of experience in DevOps and cloud engineering, I've worked on everything
              from containerization and orchestration to implementing CI/CD pipelines and infrastructure automation.
            </p>

            <p className="text-lg text-gray-400 mb-6 leading-relaxed">
              My expertise spans across Kubernetes, AWS, Docker, and infrastructure-as-code tools like Terraform.
              I'm committed to improving system reliability, reducing operational overhead, and enabling teams
              to deploy faster and more safely.
            </p>

            <p className="text-lg text-gray-400 leading-relaxed">
              When I'm not working on infrastructure challenges, you can find me exploring new cloud technologies,
              contributing to open-source projects, and sharing knowledge through technical writing.
            </p>
          </div>

          <div className="bg-dark-card border border-dark-border rounded-lg p-8">
            <h3 className="text-2xl font-bold mb-6 text-accent-cyan">Key Areas</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-accent-cyan mr-3">→</span>
                <div>
                  <h4 className="font-bold">Cloud Infrastructure</h4>
                  <p className="text-gray-400 text-sm">AWS, GCP, Azure</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-accent-cyan mr-3">→</span>
                <div>
                  <h4 className="font-bold">Container Orchestration</h4>
                  <p className="text-gray-400 text-sm">Kubernetes, Docker Swarm</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-accent-cyan mr-3">→</span>
                <div>
                  <h4 className="font-bold">CI/CD Pipelines</h4>
                  <p className="text-gray-400 text-sm">GitHub Actions, GitLab CI, Jenkins</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-accent-cyan mr-3">→</span>
                <div>
                  <h4 className="font-bold">Infrastructure as Code</h4>
                  <p className="text-gray-400 text-sm">Terraform, CloudFormation</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
