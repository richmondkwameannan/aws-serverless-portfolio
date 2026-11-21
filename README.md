# Richmond Kwame Annan | Cloud Engineer Portfolio

A highly available, cost-optimized personal portfolio website built on AWS using a serverless architecture. The site features a real-time dynamic visitor counter powered by an event-driven backend, and automated continuous deployment via GitHub Actions.

🔗 **[View the Live Portfolio Website](http://my-visitor-counter-bucket.s3-website-us-east-1.amazonaws.com/)** 

## 🛠️ Architecture Overview

The project leverages a completely serverless infrastructure to maintain high availability and near-zero operating costs:

- **Frontend Hosting:** Amazon S3 (Static Website Hosting)
- **CI/CD Pipeline:** GitHub Actions (OIDC authenticated, zero long-lived secrets)
- **API Layer:** Amazon API Gateway (HTTP API)
- **Compute:** AWS Lambda (Python environment)
- **Database:** Amazon DynamoDB (Atomic visitor counts)

## 🚀 CI/CD & Deployment Pipeline

This repository is fully automated. Any push to the `main` branch that modifies `index.html`, `style.css`, or `script.js` triggers a GitHub Actions workflow.

### Key Pipeline Features:
1. **OIDC Authentication:** The GitHub runner authenticates to AWS using OpenID Connect (OIDC) and an IAM role, completely eliminating the need to store long-lived AWS Access Keys in GitHub Secrets.
2. **Granular S3 Sync:** The workflow uses `aws s3 sync` to deploy assets securely.
3. **Cache Optimization:** HTML files are deployed with `no-cache` headers so edits show up instantly, while CSS/JS files are deployed with a 1-hour cache to optimize load times.
4. **Least Privilege:** The IAM role used by GitHub Actions is tightly scoped to only allow `s3:PutObject` and `s3:ListBucket` on this specific S3 bucket.

## 🧠 Key Technical Challenges & Solutions

**1. Cross-Origin Resource Sharing (CORS) Mitigation**
- **Challenge:** The browser blocked frontend `fetch` requests originating from the S3 domain to the API Gateway endpoint.
- **Solution:** Configured strict CORS headers inside API Gateway, explicitly permitting `POST` methods to allow the browser to securely hand off data payload variables.

**2. URL Resource Path Mapping (404 Troubleshooting)**
- **Challenge:** Handled 404 errors during early stage deployments due to route path mismatches between the frontend fetch script and backend API Gateway paths.
- **Solution:** Conducted browser network tab analysis to trace the request pipeline, realigned the URL mapping to include the deployment stage (`/default`), and correctly targeted the explicit `/update-count` resource path.

**3. Secure CI/CD Authentication**
- **Challenge:** Hardcoding AWS credentials in GitHub Secrets poses a security risk if rotated or leaked.
- **Solution:** Implemented GitHub OIDC identity provider integration with AWS IAM. The workflow generates short-lived tokens per run, restricting deployment access solely to the `main` branch of this specific repository.

## 📂 Repository Structure

- `index.html` — The polished frontend web template utilizing a responsive, dark-mode UI with asynchronous JavaScript API integration.
- `style.css` — Custom styling for the portfolio, including the glassmorphic UI, responsive grid, and hover animations.
- `script.js` — Handles the dynamic visitor counter (with count-up animation) and mobile navigation toggling.
- `.github/workflows/deploy.yml` — The CI/CD pipeline definition for automated S3 deployment.
