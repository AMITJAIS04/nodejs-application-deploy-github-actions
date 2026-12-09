🚀 CI/CD Pipeline for Node.js Application Deployment using Docker & GitHub Actions

📌 Project Overview

This project demonstrates the implementation of an automated CI/CD (Continuous Integration and Continuous Deployment) pipeline for a Node.js application using Docker, Docker Compose, GitHub Actions, and AWS EC2.

The main objective is to automate the application build and deployment process, reduce manual intervention, and ensure consistent application deployment using DevOps practices.

🛠️ Technologies & Tools Used

Technology

Purpose

Node.js

Application runtime environment

Docker

Containerization of the application

Docker Compose

Container management and orchestration

Git & GitHub

Source code management

GitHub Actions

CI/CD pipeline automation

AWS EC2

Cloud-based application deployment

Linux

Server environment

🏗️ Project Architecture

Developer → GitHub Repository → GitHub Actions → Docker Build → AWS EC2 → Running Node.js Application

⚙️ Project Implementation

1. Node.js Application

Created a Node.js application.

Configured application dependencies using package.json.

Prepared the application for containerized deployment.

2. Docker Containerization

Created a Dockerfile to containerize the Node.js application.

Used node:22-alpine as the base image.

Installed application dependencies.

Configured the application to run inside a Docker container.

Ensured consistent application execution across environments.

3. Docker Compose

Created a docker-compose.yml configuration file.

Configured application services and port mapping.

Simplified container creation, startup, and management.

Used Docker Compose commands to manage the application.

4. CI/CD Pipeline Using GitHub Actions

Implemented an automated CI/CD workflow using GitHub Actions.

Continuous Integration (CI):

Integrated GitHub Actions with the GitHub repository.

Configured workflow automation using YAML.

Automated the application build process.

Used Docker to build the application image.

Continuous Deployment (CD):

Automated the deployment workflow for the application.

Used AWS EC2 as the deployment environment.

Deployed the containerized Node.js application.

Verified application availability after deployment.

5. AWS EC2 Deployment

Launched an AWS EC2 instance.

Prepared the Linux environment for application deployment.

Configured Docker and required dependencies.

Deployed the Node.js application using Docker.

Verified the application through its accessible endpoint.

🐳 Useful Docker Commands

Build Docker Image:

docker build -t node-app .

Run Docker Container:

docker run -d -p 3000:3000 --name node-app node-app

Check Running Containers:

docker ps

View Docker Images:

docker images

Stop Container:

docker stop node-app

Remove Container:

docker rm node-app

🐳 Docker Compose Commands

Start Application:

docker compose up -d

Check Running Services:

docker compose ps

View Application Logs:

docker compose logs

Stop Application:

docker compose down

🎯 Key Learnings

Hands-on experience with Docker containerization.

Understanding Docker images, containers, and Docker Compose.

Implementing CI/CD automation using GitHub Actions.

Understanding YAML-based workflow configuration.

Automating application build and deployment.

Deploying containerized applications on AWS EC2.

Understanding real-world DevOps workflows and practices.

📚 Skills Demonstrated

Docker Docker Compose Git GitHub GitHub Actions CI/CD AWS EC2 Linux Node.js DevOps Automation

👨‍💻 Author

Amit Jaiswar

Cloud & Infrastructure | Aspiring DevOps Engineer

LinkedIn: https://linkedin.com/in/amit-jais04

⭐ If you find this project useful, feel free to explore the repository and share your feedback!
