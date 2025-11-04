# Deployment Guide - Algorithm Visualizer Pro

This guide provides step-by-step instructions for deploying your Algorithm Visualizer Pro application to Vercel.

## Prerequisites

Before deploying, make sure you have:
- A GitHub account
- A Vercel account (free tier is sufficient)
- Your project code pushed to a GitHub repository

## Step-by-Step Deployment Instructions

### Step 1: Prepare Your Project

1. **Ensure all code is committed to Git:**
   ```bash
   git add .
   git commit -m "Prepare for deployment"
   ```

2. **Push to GitHub:**
   ```bash
   git push origin main
   ```

### Step 2: Connect to Vercel

1. **Go to Vercel:**
   - Visit [vercel.com](https://vercel.com)
   - Click "Sign Up" or "Log In"
   - Sign in with your GitHub account

2. **Import Your Project:**
   - Click "Add New..." → "Project"
   - Select "Import Git Repository"
   - Find your repository in the list and click "Import"

### Step 3: Configure Your Project

1. **Project Settings:**
   - **Project Name:** Choose a name (e.g., `algorithm-visualizer-pro`)
   - **Framework Preset:** Vite (should be auto-detected)
   - **Root Directory:** `./` (leave as default)
   - **Build Command:** `npm run build` (auto-detected)
   - **Output Directory:** `dist` (auto-detected)

2. **Environment Variables:**
   
   You need to add the following environment variables from your Lovable Cloud setup:

   Click "Environment Variables" and add these:

   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
   VITE_SUPABASE_PROJECT_ID=your_project_id
   ```

   **Where to find these values:**
   - In Lovable, go to your project's Cloud view
   - Click on "Settings" or "Project Info"
   - Copy the values for:
     - Supabase URL
     - Supabase Publishable Key (Anon Key)
     - Project ID

   **Important:** Make sure to add all three variables for all environments (Production, Preview, Development)

### Step 4: Deploy

1. **Click "Deploy"**
   - Vercel will start building your project
   - This typically takes 2-5 minutes
   - You can watch the build logs in real-time

2. **Wait for Deployment to Complete**
   - Once complete, you'll see a success message
   - Vercel will provide a URL like: `https://your-project-name.vercel.app`

### Step 5: Configure Custom Domain (Optional)

1. **Go to Project Settings:**
   - Click on your deployed project
   - Go to "Settings" → "Domains"

2. **Add Custom Domain:**
   - Click "Add"
   - Enter your domain name
   - Follow Vercel's instructions to update your DNS records

3. **SSL Certificate:**
   - Vercel automatically provisions an SSL certificate
   - Your site will be accessible via HTTPS

### Step 6: Set Up Supabase CORS (Important!)

For your Supabase backend to work with your deployed app, you need to configure CORS:

1. **Get Your Vercel URL:**
   - Copy your Vercel deployment URL (e.g., `https://your-app.vercel.app`)

2. **Configure in Lovable Cloud:**
   - Go to your Lovable project
   - Open the Cloud view
   - Go to Authentication settings
   - Add your Vercel URL to the list of allowed redirect URLs

### Step 7: Test Your Deployment

1. **Visit your deployed site:**
   - Click the Vercel URL
   - Test all main features:
     - ✅ User authentication (sign up/sign in)
     - ✅ Algorithm visualizations
     - ✅ Search algorithms
     - ✅ Practice problems
     - ✅ AI Tutor chat
     - ✅ Dashboard stats

2. **Check for errors:**
   - Open browser console (F12)
   - Look for any error messages
   - Test authentication flow completely

## Automatic Deployments

Vercel automatically deploys your app when you push to GitHub:

- **Production:** Pushes to `main` branch → Production deployment
- **Preview:** Pushes to other branches → Preview deployment (with unique URL)

## Troubleshooting

### Build Fails

**Issue:** Build fails with "Module not found" error
**Solution:** 
```bash
# Make sure all dependencies are in package.json
npm install
git add package.json package-lock.json
git commit -m "Update dependencies"
git push
```

### Authentication Not Working

**Issue:** Users can't sign in or sign up
**Solution:**
- Check environment variables are set correctly in Vercel
- Verify Supabase CORS settings include your Vercel URL
- Check Supabase auth is configured for auto-confirm emails

### API Calls Failing

**Issue:** Features that use Supabase aren't working
**Solution:**
- Verify all environment variables are set
- Check Supabase project is active
- Review edge function logs in Lovable Cloud

### Images or Assets Not Loading

**Issue:** Static assets return 404 errors
**Solution:**
- Make sure assets are in the `public/` folder
- Check image paths are relative (not absolute)
- Clear Vercel cache and redeploy

## Performance Optimization

1. **Enable Vercel Analytics:**
   - Go to Project Settings → Analytics
   - Enable Web Analytics

2. **Configure Caching:**
   - Vercel automatically caches static assets
   - No additional configuration needed

3. **Monitor Performance:**
   - Use Vercel's built-in monitoring
   - Check Core Web Vitals in the Analytics dashboard

## Security Best Practices

1. **Environment Variables:**
   - Never commit `.env` files to Git
   - Use Vercel's environment variable management
   - Rotate keys if accidentally exposed

2. **HTTPS:**
   - Vercel provides automatic HTTPS
   - Enforce HTTPS in your app settings

3. **Row-Level Security:**
   - Ensure all Supabase tables have RLS enabled
   - Test policies thoroughly before production use

## Updating Your Deployment

To update your deployed application:

1. **Make changes locally:**
   ```bash
   # Edit your code
   git add .
   git commit -m "Description of changes"
   ```

2. **Push to GitHub:**
   ```bash
   git push origin main
   ```

3. **Automatic Deployment:**
   - Vercel detects the push
   - Automatically builds and deploys
   - Your site updates in 2-5 minutes

## Rolling Back Deployments

If something goes wrong:

1. **Go to Vercel Dashboard:**
   - Click on your project
   - Go to "Deployments"

2. **Find Previous Deployment:**
   - Look at the list of deployments
   - Find the last working version

3. **Promote to Production:**
   - Click the three dots menu
   - Select "Promote to Production"

## Support and Resources

- **Vercel Documentation:** [vercel.com/docs](https://vercel.com/docs)
- **Lovable Documentation:** [docs.lovable.dev](https://docs.lovable.dev)
- **Supabase Documentation:** Available in Lovable Cloud
- **Community Support:** Lovable Discord community

## Post-Deployment Checklist

- [ ] Application loads successfully
- [ ] Authentication works (sign up/sign in/sign out)
- [ ] All visualizers work correctly
- [ ] Practice problems load
- [ ] AI Tutor responds
- [ ] Dashboard displays user data
- [ ] Environment variables are set
- [ ] Custom domain configured (if applicable)
- [ ] Analytics enabled
- [ ] CORS configured in Supabase
- [ ] All edge functions deployed

## Cost Considerations

**Vercel Free Tier Includes:**
- Unlimited personal projects
- 100GB bandwidth per month
- Automatic HTTPS
- Preview deployments
- Analytics (basic)

**Lovable Cloud:**
- Free tier includes limited usage
- Monitor usage in Cloud dashboard
- Upgrade if needed for production use

---

Congratulations! Your Algorithm Visualizer Pro is now live! 🎉

Your users can now:
- Learn algorithms with interactive visualizations
- Solve practice problems
- Get help from the AI tutor
- Track their progress on the dashboard

Share your deployment URL and start helping others learn DSA!
