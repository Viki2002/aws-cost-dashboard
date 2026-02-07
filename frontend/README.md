
# Instructions for Running the AWS Cost Intelligence Dashboard

## Prerequisites

- Node.js (v18+)
- npm

## Setup & Run Locally

1. Open a terminal in this directory (`frontend`).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser to `http://localhost:5173`.

## Build for Production

1. Build the project:
   ```bash
   npm run build
   ```
2. The output will be in the `dist` folder.
3. Deploy the contents of the `dist` folder to your web server (Nginx, S3, etc.).

## Deployment to EC2 (Nginx)

The build output is static files. You can copy them to your Nginx root:

```bash
# On your local machine (assuming you are in the project root)
npm run build
scp -r dist/* ubuntu@<your-ec2-ip>:/home/ubuntu/cost-dashboard/frontend/

# On the EC2 server (ensure nginx is configured to serve this directory)
# Example Nginx config snippet:
# location / {
#     root /home/ubuntu/cost-dashboard/frontend;
#     try_files $uri $uri/ /index.html;
# }
```
