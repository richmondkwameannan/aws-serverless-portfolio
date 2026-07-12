# AWS Serverless Portfolio & Visitor Counter

A highly available, cost-optimized personal portfolio website built on AWS using a serverless architecture. The site features a real-time dynamic visitor counter powered by an event-driven backend.

## 🚀 Live Demo
[👉 View My Live Portfolio Website](http://my-visitor-counter-bucket.s3-website-us-east-1.amazonaws.com)

## 🛠️ Architecture Overview
The project leverages the following AWS services to achieve a completely serverless infrastructure:
- **Frontend Hosting:** Amazon S3 configured for static website hosting.
- **API Layer:** Amazon API Gateway (HTTP API) route triggering the backend logic.
- **Compute:** AWS Lambda running a Python execution environment.
- **Database:** Amazon DynamoDB tracking atomic visitor counts.

## 🧠 Key Technical Challenges & Solutions

### 1. Cross-Origin Resource Sharing (CORS) Mitigation
- **Challenge:** The browser blocked frontend fetch requests originating from the S3 domain to the API Gateway endpoint.
- **Solution:** Configured strict CORS headers inside API Gateway, explicitly permitting `POST` methods and allowing the browser to securely hand off data payload variables.

### 2. URL Resource Path Mapping (404 Troubleshooting)
- **Challenge:** Handled 404 errors during early stage deployments due to route path mismatches between the frontend fetch script and backend API Gateway paths.
- **Solution:** Conducted browser network tab analysis to trace the request pipeline, realigned the URL mapping to include the deployment stage (`/default`), and correctly targeted the explicit `/update-count` resource path.

## 📄 Repository Structure
- `index.html` - Polished frontend web template utilizing a modern glassmorphic UI design and asynchronous JavaScript API integration.
