🚀 Node.js Application Deployment using AWS EC2 & GitHub Actions

<p align="center">
<img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
<img src="https://img.shields.io/badge/AWS-EC2-FF9900?style=for-the-badge&logo=amazonaws&logoColor=white" />
<img src="https://img.shields.io/badge/GitHub-Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" />
<img src="https://img.shields.io/badge/CI%2FCD-Automation-success?style=for-the-badge" />
</p>

📌 Project Overview

This project demonstrates how to deploy a Node.js application on AWS EC2 using GitHub Actions for Continuous Integration and Continuous Deployment (CI/CD).

Whenever new code is pushed to the GitHub repository, GitHub Actions automates the deployment process to the EC2 server.

🛠️ Technologies Used
Node.js – Backend application runtime.
AWS EC2 – Cloud hosting server.
GitHub – Source code management.
GitHub Actions – CI/CD automation.
Ubuntu Linux – Server operating system.
Git – Version control.
✨ Project Features
Automated application deployment.
CI/CD pipeline using GitHub Actions.
Hosting Node.js application on AWS EC2.
Automatic deployment whenever code is pushed to GitHub.
Secure server connection using SSH.
Reduced manual deployment efforts.
🎨 Website Design & UI Enhancements
Modern dark theme with gradient backgrounds.
Responsive design for desktop and mobile.
Added project overview and technology cards.
Improved UI using HTML and CSS.
Added deployment status and developer credit.
Successfully deployed the updated design on AWS EC2.
🏗️ Project Architecture
text
Developer
    |
    v
GitHub Repository
    |
    v
GitHub Actions
    |
    v
CI/CD Workflow
    |
    v
AWS EC2 Instance
    |
    v
Node.js Application

⚙️ Deployment Steps
1. Launch AWS EC2 Instance
Create an EC2 instance on AWS.
Configure the security group.
Connect to the instance using SSH.
2. Install Required Dependencies

Install Node.js, npm and Git on the EC2 instance.

3. Clone GitHub Repository
bash
git clone https://github.com/AMITJAIS04/nodejs-application-deploy-github-actions.git

4. Configure GitHub Actions
Create a .github/workflows directory.
Configure the GitHub Actions workflow file.
Add required GitHub Secrets for secure deployment.
5. Deploy Application
Push code to the GitHub repository.
GitHub Actions automatically triggers the workflow.
The workflow deploys the application to the EC2 instance.
🔄 CI/CD Pipeline

The deployment process follows these steps:

Developer pushes code to GitHub.
GitHub Actions detects the new commit.
The workflow starts automatically.
GitHub Actions connects to the EC2 instance.
The application is updated on the EC2 server.
🔐 Security
SSH-based server authentication.
GitHub Secrets for sensitive credentials.
AWS Security Groups to control inbound traffic.
No credentials stored directly in the source code.
📂 GitHub Repository

Project Link:

Node.js Application Deployment using GitHub Actions

👨‍💻 Author

Amit Jaiswal

GitHub: @AMITJAIS04

🎯 Conclusion

This project demonstrates an automated CI/CD deployment pipeline using GitHub Actions and AWS EC2.

It helps reduce manual deployment efforts, improve deployment efficiency, and automate the application delivery process.

⭐ If you find this project useful, feel free to star the repository!
