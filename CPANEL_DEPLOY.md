# cPanel Deployment Guide for Skylofy

## Build Summary
- ✅ Static export configured (`output: "export"`)
- ✅ Output directory: `out/`
- ✅ All pages pre-rendered as static HTML

## Deployment Steps

### 1. Build the Project Locally
```bash
npm run build
```
This creates the `out` folder with all static files.

### 2. Upload to cPanel

#### Option A: Using File Manager
1. Log in to your cPanel
2. Go to **File Manager**
3. Navigate to `public_html` (or your domain's root folder)
4. Upload all contents from the `out` folder
5. Ensure `.htaccess` file is uploaded (create one if needed - see below)

#### Option B: Using FTP
1. Connect to your server via FTP (FileZilla, etc.)
2. Navigate to `public_html`
3. Upload all files from the `out` folder

### 3. Create .htaccess File (if not exists)

Create a `.htaccess` file in your `public_html` with:

```apache
# Enable Rewrite Engine
RewriteEngine On

# Handle client-side routing for Next.js
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_URI} !^/api
RewriteRule ^(.*)$ /index.html [L,QSA]

# Force HTTPS (optional but recommended)
# RewriteCond %{HTTPS} off
# RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Security Headers
<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set X-Frame-Options "SAMEORIGIN"
  Header set X-XSS-Protection "1; mode=block"
</IfModule>

# Enable GZIP compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
</IfModule>
```

### 4. Set Up Environment Variables (if needed)

Since this is a static export, environment variables are baked in at build time. If you need to change them:
1. Update `.env.local` locally
2. Rebuild: `npm run build`
3. Re-upload the `out` folder

### 5. Configure Domain (if needed)

1. In cPanel, go to **Domains**
2. Add your domain or subdomain
3. Point it to the folder where you uploaded the files

## Important Notes

### API Routes
- The `/api/chat` route is marked as dynamic (ƒ)
- **Static export does NOT support API routes**
- You have two options:
  1. **Remove the API route** and call external APIs directly from the client
  2. **Set up a separate backend** for API functionality

### Images
- Place all images in the `public/images` folder before building
- They will be automatically copied to the `out` folder

### Limitations of Static Export
- ❌ No server-side rendering (SSR)
- ❌ No API routes
- ❌ No dynamic server-side features
- ✅ All pages are pre-built and served as static HTML
- ✅ Client-side interactivity still works (React, framer-motion, etc.)

## Troubleshooting

### 404 Errors on Refresh
Make sure the `.htaccess` file is properly configured to redirect all routes to `index.html`.

### Images Not Loading
- Check that images are in the `public` folder
- Reference them with absolute paths: `/images/your-image.jpg`
- Rebuild after adding new images

### Styles Not Loading
- Ensure all files were uploaded correctly
- Check file permissions (should be 644 for files, 755 for folders)
- Clear browser cache

## Post-Deployment Checklist

- [ ] All pages load correctly
- [ ] Navigation works between pages
- [ ] Images display properly
- [ ] Forms/interactions work (if any)
- [ ] Mobile responsiveness is maintained
- [ ] SSL certificate is active (HTTPS)

## Quick Deploy Command

After building, you can use rsync (if your host supports it):

```bash
npm run build
rsync -avz --delete out/ your-username@your-domain.com:/home/username/public_html/
```

---

**Build Configuration:**
- Next.js: 16.1.6
- Output: Static Export
- Dist Dir: `out`
- Images: Unoptimized (required for static export)
