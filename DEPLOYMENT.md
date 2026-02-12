# Deployment Guide - NyayaAI

## Build for Production

### 1. Create Production Build
```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### 2. Preview Production Build Locally
```bash
npm run preview
```

---

## Deployment Options

### Option 1: Vercel (Recommended)

**Steps:**
1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Follow prompts and your app will be live!

**Or use Vercel Dashboard:**
1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Vercel auto-detects Vite
4. Click Deploy

**Configuration**: No additional config needed for Vite + React

---

### Option 2: Netlify

**Steps:**
1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Build and deploy:
   ```bash
   npm run build
   netlify deploy --prod --dir=dist
   ```

**Or use Netlify Dashboard:**
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the `dist` folder
3. Your app is live!

**Configuration**: Create `netlify.toml`:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

### Option 3: GitHub Pages

**Steps:**
1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Update `vite.config.js`:
   ```javascript
   export default defineConfig({
     plugins: [react()],
     base: '/NYAYA/', // Your repo name
   })
   ```

3. Add to `package.json`:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

5. Enable GitHub Pages in repo settings

---

### Option 4: AWS S3 + CloudFront

**Steps:**
1. Build the project:
   ```bash
   npm run build
   ```

2. Create S3 bucket:
   ```bash
   aws s3 mb s3://nyayaai-app
   ```

3. Upload files:
   ```bash
   aws s3 sync dist/ s3://nyayaai-app
   ```

4. Enable static website hosting in S3 console

5. Create CloudFront distribution pointing to S3

6. Update DNS to point to CloudFront

---

### Option 5: Docker

**Create `Dockerfile`:**
```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**Create `nginx.conf`:**
```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

**Build and run:**
```bash
docker build -t nyayaai .
docker run -p 80:80 nyayaai
```

---

## Environment Variables

If you add environment variables later:

**Create `.env`:**
```
VITE_API_URL=https://api.nyayaai.com
VITE_API_KEY=your_api_key
```

**Access in code:**
```javascript
const apiUrl = import.meta.env.VITE_API_URL
```

**Note**: Prefix all variables with `VITE_`

---

## Pre-Deployment Checklist

- [ ] Test production build locally (`npm run preview`)
- [ ] Check all routes work correctly
- [ ] Verify responsive design on multiple devices
- [ ] Test all interactive features
- [ ] Optimize images (if any added)
- [ ] Update meta tags in `index.html`
- [ ] Add favicon
- [ ] Set up analytics (optional)
- [ ] Configure error tracking (optional)
- [ ] Set up custom domain (optional)

---

## Post-Deployment

### Custom Domain Setup

**Vercel:**
1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records as instructed

**Netlify:**
1. Go to Domain Settings
2. Add custom domain
3. Update DNS records

### SSL Certificate
- Vercel: Automatic
- Netlify: Automatic
- AWS: Use AWS Certificate Manager

### Performance Optimization

1. **Enable Compression**: Most platforms do this automatically
2. **CDN**: Vercel and Netlify include CDN
3. **Caching**: Configure cache headers if needed

---

## Monitoring

### Analytics Options
- Google Analytics
- Vercel Analytics
- Plausible Analytics

### Error Tracking
- Sentry
- LogRocket
- Rollbar

---

## Continuous Deployment

### GitHub Actions Example

**Create `.github/workflows/deploy.yml`:**
```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

---

## Troubleshooting

### Routes not working (404 on refresh)
- Add redirect rules for SPA routing
- See platform-specific configuration above

### Build fails
- Check Node version (use v16+)
- Clear node_modules and reinstall
- Check for syntax errors

### Slow loading
- Enable compression
- Optimize images
- Use CDN
- Code splitting (Vite does this automatically)

---

## Cost Estimates

| Platform | Free Tier | Paid Plans |
|----------|-----------|------------|
| Vercel | Yes (Hobby) | From $20/mo |
| Netlify | Yes (100GB/mo) | From $19/mo |
| GitHub Pages | Yes (1GB) | Free |
| AWS S3 | ~$0.50/mo | Pay as you go |

---

## Recommended Setup

**For Development/Testing:**
- Vercel or Netlify (free tier)

**For Production:**
- Vercel Pro or Netlify Pro
- Custom domain
- Analytics enabled
- Error tracking

---

## Support

For deployment issues:
- Check platform documentation
- Review build logs
- Test locally first
- Verify environment variables

---

Happy deploying! 🚀
