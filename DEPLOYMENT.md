# Frontier Vibe - Cloudflare Workers Deployment

## ✅ Deployment Complete

Your Worker has been successfully deployed to:
**https://frontier-vibe-site.syed-owais.workers.dev**

## 🌐 Setting Up Custom Domains

To connect your custom domains (frontiervibe.com and www.frontiervibe.com), follow these steps:

### Method 1: Using Cloudflare Dashboard (Recommended)

1. **Go to Cloudflare Dashboard**
   - Navigate to: https://dash.cloudflare.com
   - Select your account

2. **Open Workers & Pages**
   - Click on "Workers & Pages" from the left sidebar
   - Find and click on "frontier-vibe-site"

3. **Add Custom Domain**
   - Click on the "Settings" tab
   - Scroll to "Domains & Routes"
   - Click "Add Custom Domain"
   - Enter: `frontiervibe.com`
   - Click "Add Custom Domain"

4. **Add www Subdomain**
   - Click "Add Custom Domain" again
   - Enter: `www.frontiervibe.com`
   - Click "Add Custom Domain"

5. **DNS Configuration**
   - Cloudflare will automatically create the necessary DNS records
   - The www subdomain will be redirected to the apex domain by the Worker

### Method 2: Using Zone ID in wrangler.toml

If you prefer configuration file approach:

1. **Get your Zone ID**
   ```bash
   npx wrangler whoami
   ```

2. **Find your zone**
   - Go to https://dash.cloudflare.com
   - Click on your domain "frontiervibe.com"
   - Copy the Zone ID from the right sidebar

3. **Update wrangler.toml** with:
   ```toml
   routes = [
     { pattern = "frontiervibe.com/*", zone_name = "frontiervibe.com" },
     { pattern = "www.frontiervibe.com/*", zone_name = "frontiervibe.com" }
   ]
   ```

4. **Redeploy**
   ```bash
   npx wrangler deploy
   ```

## 🚀 What's Deployed

- ✅ Single-page site serving your index.html
- ✅ www to apex domain redirect (301)
- ✅ Clean URLs without .html extension
- ✅ Optimized for performance

## 🔧 Future Updates

To update your site:

1. Edit `index.html` (the content is embedded in worker.js)
2. Run: `npx wrangler deploy`

Or you can modify the Worker script directly in `worker.js` and redeploy.

## 📝 Notes

- The Worker serves the complete HTML inline for optimal performance
- www.frontiervibe.com automatically redirects to frontiervibe.com
- Both / and /index paths serve the same content
- Cache set to 1 hour (3600 seconds)
