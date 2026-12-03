# VibeFeed Backend Deployment on Render

## Option 1: Deploy with Render Blueprint (`render.yaml`)
1. Push the repository (including `render.yaml`) to GitHub.
2. Go to [Render Dashboard](https://dashboard.render.com/) -> **New +** -> **Blueprint**.
3. Select the `DxxrZ08/vibefeed` repository.
4. Render will read `render.yaml` and create the `vibefeed-api` web service with `rootDir: server`.
5. (Optional) Add `GNEWS_API_KEY` or `NEWS_API_KEY` when prompted, or leave them blank to use the built-in Google News RSS feed.

## Option 2: Manual Web Service Setup on Render
1. Go to [Render Dashboard](https://dashboard.render.com/) -> **New +** -> **Web Service**.
2. Connect the `DxxrZ08/vibefeed` GitHub repository.
3. Configure the service:
   - **Root Directory**: `server`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Health Check Path**: `/health`
4. Add Environment Variables:
   - `ADMIN_EMAILS`: `zaladaxrajsinh07@gmail.com`
   - `CLIENT_ORIGIN`: `https://vibefeed01.web.app,https://vibefeed01.firebaseapp.com`
   - `GNEWS_API_KEY`: *(optional)*
   - `NEWS_API_KEY`: *(optional)*

## After Render Deploys
Once Render gives you a live URL such as `https://vibefeed-api.onrender.com`:

1. Verify health: `https://vibefeed-api.onrender.com/health`
2. Update `VITE_API_URL` in `.env`:
   ```env
   VITE_API_URL=https://vibefeed-api.onrender.com/api
   ```
3. Rebuild and redeploy the frontend to Firebase Hosting:
   ```powershell
   npm.cmd run build
   firebase deploy --only hosting
   ```
