# Deployment Guide - Digital Fitness Planner

## Deployment Options

### Option 1: Heroku (Backend) + Vercel (Frontend) - RECOMMENDED

#### Backend Deployment to Heroku

##### Prerequisites
- Heroku account (https://www.heroku.com)
- Heroku CLI installed
- Git repository

##### Steps

1. **Create Heroku App**
```bash
cd backend
heroku login
heroku create your-fitness-app-api
```

2. **Set Environment Variables**
```bash
heroku config:set MONGODB_URI=your_mongodb_atlas_uri
heroku config:set JWT_SECRET=your_strong_secret_key
heroku config:set NODE_ENV=production
heroku config:set SPOONACULAR_API_KEY=your_api_key
```

3. **Deploy**
```bash
git push heroku main
```

4. **Get Your Backend URL**
```bash
heroku info -a your-fitness-app-api
```
Backend URL: `https://your-fitness-app-api.herokuapp.com`

#### Frontend Deployment to Vercel

##### Prerequisites
- Vercel account (https://vercel.com)
- GitHub account with repository

##### Steps

1. **Push to GitHub**
```bash
git remote add origin https://github.com/yourusername/digital-fitness.git
git push -u origin main
```

2. **Connect to Vercel**
- Go to https://vercel.com/new
- Click "Import Git Repository"
- Select your repository
- Select "frontend" as root directory

3. **Environment Variables**
Add in Vercel dashboard:
```
REACT_APP_API_URL=https://your-fitness-app-api.herokuapp.com/api
```

4. **Deploy**
- Vercel automatically deploys on push
- Your site: `https://your-project.vercel.app`

### Option 2: AWS (Full Stack)

#### EC2 for Backend
1. Launch EC2 instance (Ubuntu)
2. Install Node.js and MongoDB
3. Clone repository
4. Install dependencies
5. Configure environment variables
6. Use PM2 for process management
7. Setup Nginx reverse proxy
8. Configure SSL with Let's Encrypt

#### S3 + CloudFront for Frontend
1. Build frontend: `npm run build`
2. Upload `build` folder to S3
3. Create CloudFront distribution
4. Point domain to CloudFront

### Option 3: DigitalOcean (Full Stack)

#### Droplet Setup
1. Create Droplet (Ubuntu 20.04)
2. SSH into droplet
3. Install Node.js, MongoDB, Nginx
4. Clone repository
5. Configure environment
6. Setup SSL/TLS

```bash
# SSH into droplet
ssh root@your_droplet_ip

# Update system
apt update && apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install MongoDB
curl -fsSL https://www.mongodb.org/static/pgp/server-5.0.asc | apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/5.0 multiverse" | tee /etc/apt/sources.list.d/mongodb-org-5.0.list
apt-get install -y mongodb-org

# Install Nginx
apt-get install -y nginx

# Install PM2
npm install -g pm2

# Clone repository
git clone https://github.com/yourusername/digital-fitness.git

# Setup backend
cd digital-fitness/backend
npm install
pm2 start server.js --name "fitness-api"

# Setup frontend
cd ../frontend
npm install
npm run build

# Configure Nginx
# Edit /etc/nginx/sites-available/default
```

### Option 4: Docker + Docker Compose

#### Dockerfile for Backend
```dockerfile
FROM node:16-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5000

CMD ["npm", "start"]
```

#### Dockerfile for Frontend
```dockerfile
FROM node:16-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

#### docker-compose.yml
```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:5.0
    volumes:
      - mongodb_data:/data/db
    environment:
      MONGO_INITDB_ROOT_USERNAME: root
      MONGO_INITDB_ROOT_PASSWORD: password

  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      MONGODB_URI: mongodb://root:password@mongodb:27017/digital-fitness
      JWT_SECRET: your_secret_key
      NODE_ENV: production
    depends_on:
      - mongodb

  frontend:
    build: ./frontend
    ports:
      - "3000:80"
    depends_on:
      - backend

volumes:
  mongodb_data:
```

## SSL/TLS Certificate Setup

### Let's Encrypt (Free)
```bash
# Install Certbot
apt-get install certbot python3-certbot-nginx

# Generate certificate
sudo certbot certonly --nginx -d yourdomain.com -d www.yourdomain.com

# Auto-renewal
systemctl enable certbot.timer
```

## Domain Setup

1. **Purchase Domain**
   - GoDaddy, Namecheap, Google Domains, etc.

2. **Configure DNS**
   - Point A record to your server IP or CDN
   - Add CNAME for www subdomain

3. **SSL Certificate**
   - Use Let's Encrypt or your registrar's SSL

## Environment Configuration for Production

### Backend .env
```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/digital-fitness
JWT_SECRET=generate_strong_random_secret_here
NODE_ENV=production
SPOONACULAR_API_KEY=your_api_key
CORS_ORIGIN=https://yourdomain.com
```

### Frontend .env.production
```
REACT_APP_API_URL=https://api.yourdomain.com/api
```

## Performance Optimization

### Backend
- Enable gzip compression
- Setup caching headers
- Use CDN for static files
- Implement rate limiting
- Database indexing

### Frontend
- Code splitting
- Lazy loading
- Image optimization
- CSS minification
- JavaScript minification

## Monitoring & Logging

### PM2 Monitoring
```bash
pm2 install pm2-logrotate
pm2 monit
```

### Logging Services
- Sentry for error tracking
- LogRocket for frontend monitoring
- Datadog for full stack monitoring

## Backup Strategy

### Database Backup
```bash
# MongoDB backup
mongodump --uri mongodb://user:pass@host/database --out ./backup

# MongoDB restore
mongorestore --uri mongodb://user:pass@host/database ./backup
```

### Automated Backups
- Setup MongoDB Atlas automatic backups
- Schedule weekly database exports
- Store backups in S3/Google Cloud

## Continuous Integration/Deployment

### GitHub Actions Example
```yaml
name: Deploy to Heroku

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{ secrets.HEROKU_API_KEY }}
          heroku_app_name: "your-fitness-app-api"
          heroku_email: "your-email@example.com"
          appdir: "backend"
```

## Post-Deployment Checklist

- ✅ Test all API endpoints
- ✅ Verify authentication works
- ✅ Test database operations
- ✅ Check error handling
- ✅ Test file uploads
- ✅ Verify CORS settings
- ✅ Test responsive design
- ✅ Verify performance
- ✅ Setup monitoring
- ✅ Document API endpoints
- ✅ Create user documentation
- ✅ Setup support system

## Scaling Considerations

### Horizontal Scaling
- Load balancing (Nginx, HAProxy)
- Multiple backend instances
- Database replication
- Caching layer (Redis)

### Database Optimization
- Implement indexes
- Archive old data
- Sharding for large datasets
- Read replicas

## Security Checklist

- ✅ Update dependencies
- ✅ Use environment variables
- ✅ Enable HTTPS/SSL
- ✅ Implement rate limiting
- ✅ CORS configuration
- ✅ Input validation
- ✅ SQL injection prevention
- ✅ XSS protection
- ✅ CSRF tokens
- ✅ Secure password hashing

## Support & Maintenance

### Regular Updates
```bash
# Check for outdated packages
npm outdated

# Update packages
npm update

# Update to latest major versions
npm install -g npm-check-updates
ncu -u
npm install
```

### Monitoring Health
- Setup uptime monitoring
- Error rate tracking
- Performance metrics
- User analytics

---

**Deployment Complete! 🚀**

For specific deployment help, refer to:
- Heroku Docs: https://devcenter.heroku.com
- Vercel Docs: https://vercel.com/docs
- AWS Docs: https://docs.aws.amazon.com
- DigitalOcean Docs: https://docs.digitalocean.com
