# Youssef Louhichi - Professional Portfolio

This repository contains the source code for my professional portfolio, showcasing my skills in Web Development, AI Integration, Data Analytics, Professional Trading, and YouTube Content Creation.

The project is built using **React** and **Vite**, and is fully configured to be deployed effortlessly to **Vercel**.

---

## 🚀 Deployment Guide for Beginners

This guide will walk you step-by-step through publishing your code on GitHub and deploying it live on Vercel to get a public URL like `https://myportfolio.vercel.app`.

### Part 1: Publishing Your Project to GitHub

Before deploying to Vercel, your code needs to be hosted on GitHub.

1. **Create a GitHub Account:**
   If you don't have one, sign up at [github.com](https://github.com/).

2. **Create a New Repository:**
   - Log into your GitHub account.
   - Click the **"+"** icon in the top right corner and select **"New repository"**.
   - Name your repository (e.g., `portfolio`).
   - Keep it **Public** (or Private if you prefer).
   - Do **NOT** check "Add a README file" (you already have one).
   - Click **"Create repository"**.

3. **Upload Your Code via VS Code (or Terminal):**
   Open your project folder in VS Code, open the built-in terminal (`Ctrl + \``), and run these commands one by one:
   
   ```bash
   git init
   git add .
   git commit -m "Initial commit for portfolio"
   ```
   
   Then, copy the commands from your new GitHub repository page that look like this:
   ```bash
   git branch -M main
   git remote add origin https://github.com/YourUsername/portfolio.git
   git push -u origin main
   ```
   *(Make sure to replace the URL above with the exact one GitHub gives you).*

---

### Part 2: Deploying the Portfolio on Vercel

Vercel is the easiest way to deploy React and Vite applications.

1. **Log into Vercel:**
   - Go to [vercel.com](https://vercel.com/) and click **"Sign Up"** or **"Log In"**.
   - Choose **"Continue with GitHub"** to automatically connect your accounts.

2. **Import Your Project:**
   - Once logged into the Vercel dashboard, click the big black button: **"Add New..."** in the top right corner.
   - Select **"Project"** from the dropdown menu.
   
3. **Connect GitHub and Select Repository:**
   - On the "Import Git Repository" page, you will see a list of your GitHub repositories.
   - Find the repository you just created (e.g., `portfolio`) and click the **"Import"** button next to it.
   *(If you don't see it, click "Adjust GitHub App Permissions" to give Vercel access to your repositories).*

4. **Configure the Project:**
   - **Project Name:** You can leave this as default.
   - **Framework Preset:** Vercel will automatically detect **"Vite"**. Leave this as is.
   - **Root Directory:** Leave as `./`.
   - **Build and Output Settings:** Leave default (Build Command: `npm run build`, Output Directory: `dist`).
   *(Note: I have already added a `vercel.json` file to your project to ensure routing works perfectly out of the box).*

5. **Deploy:**
   - Click the blue **"Deploy"** button.
   - Vercel will now build your project. This takes around 1-2 minutes. Wait until you see the celebration screen!

---

### Part 3: Accessing Your Live Public URL

Once the deployment finishes successfully:
- You will be redirected to a success page with a preview of your website.
- Click the **"Continue to Dashboard"** button.
- At the top of your Vercel project dashboard, under the "Domains" section, you will see your **live public URL** (e.g., `https://portfolio-xxxx.vercel.app`).
- Click on that link! Your portfolio is now live on the internet and you can share this link with recruiters and clients.

---

### Part 4: How to Add a Custom Domain Later (Optional)

If you want a professional domain name like `www.youssef-louhichi.com` instead of the default `.vercel.app` link:

1. **Purchase a Domain:** Buy a domain from providers like Namecheap, GoDaddy, or Hostinger.
2. **Add it to Vercel:**
   - Go to your Vercel Project Dashboard.
   - Click on the **"Settings"** tab at the top.
   - Click on **"Domains"** in the left sidebar.
   - Type in your newly purchased domain and click **"Add"**.
3. **Configure DNS Records:** Vercel will provide you with DNS records (like an `A` record and a `CNAME` record). You need to copy these and paste them into the DNS settings panel of the site where you bought your domain.
4. Once the DNS propagates (takes a few minutes to a few hours), your custom domain will securely point to your live Vercel portfolio!

---

### Verification Note
I have verified that all dependencies are correctly configured, and the production build (`npm run build`) compiles successfully without errors. A `vercel.json` routing configuration has also been included to guarantee seamless page navigation in production. Your portfolio is 100% production-ready!
