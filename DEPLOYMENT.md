# Deployment Guide for Render

## Environment Variables Required

The following environment variables need to be set in your Render dashboard:

```
NEXT_PUBLIC_SUPABASE_URL=https://mbxeafzneqmizvwzkasr.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1ieGVhZnpuZXFtaXp2d3prYXNyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg2OTM3MzAsImV4cCI6MjA3NDI2OTczMH0.ml6ydhqCCNnPUtpPxTa-hMoYqV_2c_7yucMkkkjC288
NODE_ENV=production
```

## Deployment Steps

1. **Push your code to GitHub** (if not already done)
2. **Connect to Render**:
   - Go to [render.com](https://render.com)
   - Sign up/Login with your GitHub account
   - Click "New +" and select "Web Service"
   - Connect your GitHub repository

3. **Configure the service**:
   - **Name**: `sanddep1` (or your preferred name)
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Plan**: Free (or your preferred plan)

4. **Set Environment Variables**:
   - In the Render dashboard, go to your service
   - Navigate to "Environment" tab
   - Add the environment variables listed above

5. **Deploy**:
   - Click "Create Web Service"
   - Render will automatically build and deploy your application

## Alternative: Using render.yaml

The project includes a `render.yaml` file that can be used for automatic deployment configuration. If you prefer this method:

1. Push the `render.yaml` file to your repository
2. In Render, select "Infrastructure as Code" when creating a new service
3. Render will automatically read the configuration from `render.yaml`

## Post-Deployment

After deployment, your application will be available at a URL like:
`https://sanddep1.onrender.com`

## Troubleshooting

- **Build failures**: Check that all environment variables are set correctly
- **Runtime errors**: Verify Supabase credentials are valid and accessible
- **Performance**: Consider upgrading to a paid plan for better performance and reliability

## Database Setup

Make sure your Supabase database has the required tables. The SQL schema can be found in `supabase-schema.sql` or `simple-schema.sql`.

