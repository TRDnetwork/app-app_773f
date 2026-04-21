# Dawn Brew — Deploy Instructions

## Deploy to Vercel
1. Push code to a GitHub repository
2. Log in to [Vercel](https://vercel.com) and click "New Project"
3. Import the GitHub repository
4. Confirm the project uses:
   - Framework: `Static HTML` (auto-detected)
   - Build Command: none
   - Output Directory: project root
5. Click "Deploy"

## Environment Variables
None required. This is a fully static site with no backend or API dependencies.

## First-time setup
None required. All content is hardcoded in HTML/CSS/JS. The email form is UI-only with client-side success feedback and does not connect to any service.