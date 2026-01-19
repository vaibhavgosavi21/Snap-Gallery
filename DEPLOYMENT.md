# 🚀 Deployment Guide

## Quick Deploy Options

### 1. **Vercel (Frontend) + Heroku (Backend)** ⭐ Recommended

**Frontend (Vercel):**
```bash
npm install -g vercel
vercel --prod
```

**Backend (Heroku):**
```bash
cd server
git init
heroku create your-app-name-backend
git add .
git commit -m "Deploy backend"
git push heroku main
```

### 2. **Netlify (Frontend) + Railway (Backend)**

**Frontend (Netlify):**
- Connect GitHub repo to Netlify
- Build command: `npm run build`
- Publish directory: `dist`

**Backend (Railway):**
- Connect GitHub repo to Railway
- Auto-deploys on push

### 3. **Docker Deployment**

```bash
# Build and run with Docker Compose
docker-compose up --build -d

# Or build individually
docker build -t photo-frontend .
docker build -t photo-backend ./server
```

## Environment Variables

### Frontend (.env)
```
VITE_API_URL=https://your-backend-url.herokuapp.com/api
```

### Backend (.env)
```
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/database
JWT_SECRET=your_super_secret_jwt_key_here
NODE_ENV=production
```

## Pre-Deployment Checklist

- [ ] Update CORS origins in `server/index.js`
- [ ] Set production MongoDB URI
- [ ] Generate secure JWT secret
- [ ] Update API URL in frontend
- [ ] Test build locally: `npm run build`
- [ ] Verify environment variables

## Platform-Specific Instructions

### Vercel
1. Connect GitHub repository
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Add environment variables in dashboard

### Heroku
1. Install Heroku CLI
2. `heroku create app-name`
3. `git push heroku main`
4. Set config vars: `heroku config:set KEY=value`

### Netlify
1. Drag & drop `dist` folder OR connect GitHub
2. Set build settings in `netlify.toml`
3. Add environment variables in dashboard

## Monitoring & Maintenance

- Monitor application logs
- Set up database backups
- Configure SSL certificates
- Set up domain names
- Monitor performance metrics

## Troubleshooting

**Build Fails:**
- Check Node.js version compatibility
- Verify all dependencies are installed
- Check environment variables

**CORS Errors:**
- Update allowed origins in backend
- Verify API URL in frontend

**Database Connection:**
- Check MongoDB URI format
- Verify network access in MongoDB Atlas
- Ensure IP whitelist includes deployment servers