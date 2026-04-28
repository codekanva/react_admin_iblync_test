#!/bin/bash

sudo npm i --legacy-peer-deps

echo "Starting production build..."

if npm run build:prod; then
  echo "Build completed successfully!"
  
  # Restart the frontend with PM2
  pm2 restart 'blync_frontend' || pm2 start server.js --name 'blync_frontend'

  echo "Frontend application started successfully!"
  exit 0
else
  echo "Build failed. Check the logs for errors."
  exit 1
fi