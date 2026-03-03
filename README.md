# SRE Portfolio Website

A modern, full-stack portfolio website for Site Reliability Engineers, built with FastAPI, React, TypeScript, and Kubernetes-ready deployment.

## Features

- **Dynamic Portfolio**: Showcase projects with GitHub integration
- **Blog System**: Write and publish technical articles
- **Skills Showcase**: Display your technical skills with proficiency levels
- **Contact Form**: Receive messages directly on your site
- **Admin Dashboard**: Manage content from an intuitive dashboard
- **Responsive Design**: Mobile-first design with dark theme
- **Cloud-Native**: Docker, Kubernetes, and AWS ready
- **CI/CD Pipeline**: GitHub Actions for automated deployment

## Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **PostgreSQL** - Relational database
- **SQLAlchemy** - ORM for database operations
- **JWT** - Secure authentication

### Frontend
- **React** - UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool
- **Axios** - HTTP client

### DevOps
- **Docker** - Containerization
- **Kubernetes** - Orchestration
- **GitHub Actions** - CI/CD
- **AWS EC2** - Cloud hosting

## Getting Started

### Prerequisites
- Python 3.11+
- Node.js 20+
- Docker and Docker Compose
- PostgreSQL (optional, included in docker-compose)

### Local Development

1. **Clone the repository**
```bash
git clone <repository>
cd sre-portfolio
```

2. **Set up environment variables**
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. **Start with Docker Compose**
```bash
docker-compose up
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

### Without Docker

#### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

#### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

### Public Endpoints
- `GET /api/health` - Health check
- `GET /api/projects` - Get all projects
- `GET /api/projects/{id}` - Get specific project
- `GET /api/skills` - Get all skills
- `GET /api/blog` - Get blog posts
- `GET /api/blog/{slug}` - Get blog post
- `POST /api/contact` - Submit contact form

### Admin Endpoints (Protected)
- `POST /api/admin/register` - Register admin user
- `POST /api/admin/login` - Login
- `GET /api/admin/me` - Get current user
- `POST /api/admin/change-password` - Change password
- `POST /api/admin/sync-github` - Sync GitHub projects

## Deployment

### Docker Build
```bash
# Backend
docker build -t sre-portfolio-backend ./backend

# Frontend
docker build -t sre-portfolio-frontend ./frontend
```

### Kubernetes Deployment
```bash
kubectl apply -f kubernetes/ingress.yaml
kubectl apply -f kubernetes/deployment.yaml
kubectl apply -f kubernetes/service.yaml
```

### AWS EC2 Deployment
1. Create EC2 instance (Ubuntu 22.04)
2. Install Docker and Docker Compose
3. Clone repository
4. Configure environment variables
5. Run `docker-compose up -d`
6. Set up reverse proxy (Nginx/Apache)
7. Configure SSL with Let's Encrypt

## Database Schema

### Tables
- **users** - Admin users
- **blog_posts** - Blog articles
- **skills** - Technical skills
- **projects** - Portfolio projects
- **contact_submissions** - Contact form submissions
- **settings** - Application settings

## Configuration

### Environment Variables
```
DATABASE_URL=postgresql://user:password@localhost:5432/sre_portfolio
JWT_SECRET=your-secret-key
GITHUB_TOKEN=your-github-token
ADMIN_EMAIL=admin@example.com
REACT_APP_API_URL=http://localhost:8000
```

## Project Structure

```
.
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── config.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   ├── auth.py
│   │   ├── database.py
│   │   └── routers/
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── types/
│   │   └── styles/
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── Dockerfile
├── kubernetes/
│   ├── deployment.yaml
│   ├── service.yaml
│   └── ingress.yaml
├── .github/
│   └── workflows/
│       └── deploy.yml
└── docker-compose.yml
```

## Performance Optimization

- Static site generation for blog posts
- Image optimization
- Database query optimization
- Caching strategies
- CDN integration ready
- Code splitting

## Security

- JWT authentication
- HTTPS/TLS
- CORS configuration
- SQL injection prevention (SQLAlchemy ORM)
- XSS protection
- CSRF protection
- Input validation
- Secure password hashing

## Monitoring & Analytics

- Health check endpoints
- Structured logging
- Plausible Analytics integration ready
- Kubernetes metrics
- Database monitoring

## Contributing

This is a personal portfolio project. Feel free to fork and adapt to your needs.

## License

MIT License - See LICENSE file for details

## Support

For issues or questions, please create an issue in the repository.

## Roadmap

- [ ] GitHub integration for automatic project syncing
- [ ] Email notifications
- [ ] Advanced analytics dashboard
- [ ] Multi-user support
- [ ] Dark/Light theme toggle
- [ ] RSS feed for blog
- [ ] Search functionality
- [ ] Comments on blog posts
- [ ] Social media sharing
- [ ] Automated backups
