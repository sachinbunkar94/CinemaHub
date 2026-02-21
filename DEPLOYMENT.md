# 🚀 CinemaHub - Deployment Guide

## Local Development

### Prerequisites
- Node.js 16 or higher
- npm or pnpm package manager

### Installation Steps

1. **Clone or Download Project**
```bash
# If using git
git clone <repository-url>
cd cinemahub

# Or extract the ZIP file
unzip cinemahub.zip
cd cinemahub
```

2. **Install Dependencies**
```bash
pnpm install
# or
npm install
```

3. **Run Development Server**
```bash
pnpm dev
# or
npm run dev
```

4. **Open in Browser**
Navigate to: http://localhost:3000

---

## Production Builds

### Build Locally

1. **Create Production Build**
```bash
pnpm build
# or
npm run build
```

2. **Start Production Server**
```bash
pnpm start
# or
npm start
```

3. **Test Production Build**
Navigate to: http://localhost:3000

### Build Output
- `.next/` folder contains optimized production code
- Automatic code splitting
- Optimized images
- CSS minification
- JavaScript minification

---

## Deployment Options

### 🟦 Vercel (Recommended - Free)

**Easiest deployment option for Next.js**

#### Option 1: Via Vercel CLI

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Deploy**
```bash
vercel
```

3. **Follow Prompts**
- Select your project folder
- Confirm deployment settings
- Choose a team (or create new)
- App will be live!

#### Option 2: Via GitHub

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <github-url>
git push -u origin main
```

2. **Connect to Vercel**
- Visit: https://vercel.com/new
- Import GitHub repository
- Click Deploy
- Your site is live!

#### Option 3: Drag & Drop**

1. **Visit:** https://vercel.com/new
2. **Drag and drop** your project folder
3. **Deploy** automatically

#### Vercel Features
- ✅ Free tier available
- ✅ Auto-deploys on push
- ✅ Custom domains
- ✅ SSL certificates (free)
- ✅ Edge functions
- ✅ Analytics

---

### 🟩 Netlify (Free)

1. **Install Netlify CLI**
```bash
npm i -g netlify-cli
```

2. **Build Project**
```bash
npm run build
```

3. **Deploy**
```bash
netlify deploy --prod --dir=.next
```

4. **Or Drag & Drop**
- Visit: https://app.netlify.com
- Drag `.next` folder to browser
- Live in seconds!

#### Netlify Features
- ✅ Free tier
- ✅ Easy deployments
- ✅ Automatic builds
- ✅ Custom domains
- ✅ Functions support

---

### ☁️ AWS (EC2 / Amplify)

#### AWS Amplify

1. **Push to GitHub** (see above)

2. **Connect to Amplify**
- Visit: https://aws.amazon.com/amplify
- Click "Hosting"
- Connect GitHub repo
- Select branch
- Configure build settings
- Deploy

#### AWS EC2

1. **Create EC2 Instance**
   - Amazon Linux 2 or Ubuntu
   - t2.micro (free tier)

2. **SSH into Instance**
```bash
ssh -i key.pem ec2-user@<instance-ip>
```

3. **Install Node.js**
```bash
curl -sL https://rpm.nodesource.com/setup_18.x | bash -
yum install -y nodejs
```

4. **Clone Repository**
```bash
git clone <repo-url>
cd cinemahub
```

5. **Install & Build**
```bash
npm install
npm run build
npm start
```

6. **Use PM2 for Process Management**
```bash
npm i -g pm2
pm2 start "npm start" --name cinemahub
pm2 startup
pm2 save
```

7. **Setup Nginx as Reverse Proxy**
```bash
# Install Nginx
yum install -y nginx

# Configure
sudo nano /etc/nginx/conf.d/cinemahub.conf
```

Add to config:
```nginx
upstream cinemahub {
  server 127.0.0.1:3000;
}

server {
  listen 80;
  server_name yourdomain.com;

  location / {
    proxy_pass http://cinemahub;
  }
}
```

8. **Start Nginx**
```bash
sudo systemctl start nginx
sudo systemctl enable nginx
```

---

### 🐳 Docker

#### Create Dockerfile

Create `Dockerfile` in project root:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY .next ./
COPY public ./public

EXPOSE 3000

CMD ["npm", "start"]
```

#### Build & Run

1. **Build Docker Image**
```bash
docker build -t cinemahub .
```

2. **Run Container**
```bash
docker run -p 3000:3000 cinemahub
```

3. **Push to Registry** (Docker Hub)
```bash
# Tag image
docker tag cinemahub:latest username/cinemahub:latest

# Push
docker push username/cinemahub:latest
```

#### Docker Compose

Create `docker-compose.yml`:

```yaml
version: '3'
services:
  cinemahub:
    image: cinemahub:latest
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
```

Run:
```bash
docker-compose up
```

---

### 📦 Traditional Hosting (cPanel, Shared Hosting)

Most shared hosting doesn't support Node.js, but alternatives:

#### Option 1: Node.js Hosting Services
- **Railway:** https://railway.app
- **Render:** https://render.com
- **Fly.io:** https://fly.io
- **Heroku:** https://heroku.com

#### Option 2: VPS with Node.js
- **DigitalOcean**
- **Linode**
- **Hetzner**
- **Vultr**

Follow the EC2 instructions above for these platforms.

---

## Performance Optimization

### Before Deployment

1. **Optimize Images**
```bash
# Run build
npm run build

# Check bundle size
npm run analyze
```

2. **Enable Compression**
In `next.config.mjs`:
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  poweredByHeader: false,
};

export default nextConfig;
```

3. **Set Environment Variables**
Create `.env.production`:
```
NEXT_PUBLIC_API_BASE=https://api.themoviedb.org/3
NODE_ENV=production
```

### CDN Configuration

Set headers for caching:
```javascript
// next.config.mjs
const headers = async () => {
  return [
    {
      source: '/_next/static/:path*',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=31536000, immutable',
        },
      ],
    },
  ];
};
```

---

## Domain Configuration

### For Vercel
1. Go to Project Settings
2. Click "Domains"
3. Add your custom domain
4. Follow DNS instructions

### For Netlify
1. Go to Site Settings
2. Click "Domain Management"
3. Add custom domain
4. Update DNS records

### For Other Services
Standard DNS setup:
- **A Record**: Points to your server IP
- **CNAME Record**: Points to your platform

Example DNS setup:
```
Type: A
Name: @
Value: 123.45.67.89

Type: CNAME
Name: www
Value: cinemahub.vercel.app
```

---

## SSL/TLS Certificates

### Automatic (Recommended)
Most platforms auto-generate:
- **Vercel** ✅ Auto
- **Netlify** ✅ Auto
- **AWS Amplify** ✅ Auto

### Manual with Let's Encrypt

```bash
# Install Certbot
sudo yum install -y certbot python3-certbot-nginx

# Generate certificate
sudo certbot certonly --nginx -d yourdomain.com

# Auto-renewal
sudo systemctl enable certbot.timer
```

---

## Monitoring & Analytics

### Vercel Analytics
Built-in dashboard:
- Performance metrics
- Web Vitals
- Error tracking
- Deployment history

### Netlify Analytics
Built-in dashboard:
- Page views
- Form submissions
- Error monitoring

### Google Analytics
Add to `app/layout.tsx`:
```typescript
import { GoogleAnalytics } from '@next/third-parties/google';

export default function RootLayout() {
  return (
    <html>
      <body>
        {children}
        <GoogleAnalytics gaId="G-XXXXXXXXXX" />
      </body>
    </html>
  );
}
```

---

## Troubleshooting Deployments

### Build Fails
```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
```

### Environment Variables Not Working
- Check `.env.production` is created
- Verify variable names are correct
- Restart application

### Performance Issues
- Enable Vercel Analytics
- Check bundle size
- Optimize images
- Enable caching headers

### API Errors
- Verify TMDb API access
- Check rate limiting (1,000 req/day free tier)
- Add error boundaries

---

## Recommended Deployment Flow

### Development
```
Local Dev (npm run dev) → Test → Commit → Push to GitHub
```

### Staging
```
GitHub → Auto-deploy to Staging
Review → Test → Approve
```

### Production
```
Staging → Merge to main → Auto-deploy to Production
```

### Git Workflow
```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes and commit
git add .
git commit -m "Add new feature"

# Push to GitHub
git push origin feature/new-feature

# Create Pull Request
# Merge when approved

# Auto-deploys to production!
```

---

## Cost Breakdown

### Free Tier Options
| Platform | Free Tier | Limits |
|----------|-----------|--------|
| **Vercel** | ✅ Yes | 100GB bandwidth/month |
| **Netlify** | ✅ Yes | 100GB bandwidth/month |
| **Railway** | ✅ Yes | $5 credits/month |
| **Render** | ✅ Yes | Unlimited (with limits) |
| **AWS** | ✅ Yes | 12 months free EC2 |

### Estimated Costs
- **Starter**: $0 (free tier)
- **Growth**: $10-20/month
- **Scale**: $50-100+/month

---

## Next Steps

1. **Choose Platform** - Vercel recommended for Next.js
2. **Prepare Environment** - Ensure dependencies installed
3. **Build Locally** - Test build works
4. **Deploy** - Use your chosen platform
5. **Configure Domain** - Add custom domain
6. **Setup SSL** - Enable HTTPS
7. **Monitor** - Track performance
8. **Optimize** - Improve based on metrics

---

## Support Resources

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Netlify Docs**: https://docs.netlify.com
- **AWS Docs**: https://docs.aws.amazon.com

---

**Ready to deploy? Choose your platform and go live! 🚀**
