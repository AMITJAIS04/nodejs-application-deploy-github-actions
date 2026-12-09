import express from "express";

const app = express();
const PORT = process.env.PORT ?? 8080;

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Cloud & DevOps | Amit Jaiswar</title>

      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: Arial, sans-serif;
          background: #0b1120;
          color: #ffffff;
          line-height: 1.6;
        }

        header {
          padding: 22px 8%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #263248;
        }

        .logo {
          font-size: 22px;
          font-weight: bold;
          color: #38bdf8;
        }

        .status {
          color: #4ade80;
          font-size: 14px;
        }

        .hero {
          text-align: center;
          padding: 90px 20px 65px;
          background: linear-gradient(135deg, #111c35, #192b52, #31245c);
        }

        .hero h1 {
          font-size: clamp(32px, 5vw, 52px);
          margin-bottom: 15px;
        }

        .hero h1 span {
          color: #38bdf8;
        }

        .hero p {
          color: #cbd5e1;
          max-width: 650px;
          margin: auto;
          font-size: 17px;
        }

        .author {
          margin-top: 16px;
          font-size: 13px;
          color: #94a3b8;
          letter-spacing: 1px;
        }

        .author span {
          color: #38bdf8;
          font-weight: 600;
        }

        .tag {
          display: inline-block;
          margin-top: 25px;
          padding: 9px 18px;
          background: #164e63;
          color: #67e8f9;
          border-radius: 30px;
          font-size: 14px;
        }

        .container {
          max-width: 1050px;
          margin: auto;
          padding: 55px 22px;
        }

        .section-title {
          text-align: center;
          font-size: 29px;
          margin-bottom: 30px;
        }

        .about {
          background: #151f32;
          border: 1px solid #293950;
          padding: 30px;
          border-radius: 15px;
          margin-bottom: 45px;
        }

        .about p {
          color: #cbd5e1;
          margin-top: 12px;
        }

        .cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
        }

        .card {
          background: #151f32;
          padding: 25px;
          border-radius: 14px;
          border: 1px solid #293950;
          transition: 0.3s;
        }

        .card:hover {
          transform: translateY(-6px);
          border-color: #38bdf8;
        }

        .card h3 {
          color: #38bdf8;
          margin-bottom: 10px;
        }

        .card p {
          color: #cbd5e1;
          font-size: 14px;
        }

        .tech {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 12px;
          margin-top: 25px;
        }

        .tech span {
          background: #1e293b;
          border: 1px solid #334155;
          color: #7dd3fc;
          padding: 10px 18px;
          border-radius: 8px;
        }

        .deployment {
          text-align: center;
          background: linear-gradient(135deg, #123b39, #142b3d);
          padding: 30px;
          border-radius: 15px;
          border: 1px solid #267d68;
          margin-top: 45px;
        }

        .deployment h2 {
          color: #4ade80;
          margin-bottom: 10px;
        }

        footer {
          text-align: center;
          padding: 25px;
          border-top: 1px solid #263248;
          color: #94a3b8;
          font-size: 14px;
        }

        @media (max-width: 600px) {
          header {
            padding: 18px;
          }

          .hero {
            padding: 65px 18px;
          }

          .container {
            padding: 35px 18px;
          }
        }
      </style>
    </head>

    <body>

      <header>
        <div class="logo">☁ Cloud & DevOps</div>
        <div class="status">● Application Online</div>
      </header>

      <section class="hero">

        <h1>Welcome to My <span>DevOps Project</span></h1>

        <p>
          Building, Automating and Deploying Applications
          using Docker, GitHub Actions and AWS Cloud.
        </p>

        <div class="author">
          Designed & Deployed by <span>Amit Jaiswar</span>
        </div>

        <div class="tag">
          🚀 Successfully Deployed on AWS EC2
        </div>

      </section>

      <main class="container">

        <h2 class="section-title">About This Project</h2>

        <div class="about">
          <h2>CI/CD Pipeline for Node.js Application</h2>

          <p>
            This project demonstrates an automated Continuous
            Integration and Continuous Deployment pipeline.
            The Node.js application is containerized using Docker
            and deployed on AWS EC2 using GitHub Actions.
          </p>

          <p>
            Whenever new code changes are pushed to GitHub,
            the workflow automates the deployment process,
            helping reduce manual effort and improve consistency.
          </p>
        </div>

        <h2 class="section-title">Technologies Used</h2>

        <div class="cards">

          <div class="card">
            <h3>🐳 Docker</h3>
            <p>
              Containerized the Node.js application
              to provide consistent execution across environments.
            </p>
          </div>

          <div class="card">
            <h3>⚙️ GitHub Actions</h3>
            <p>
              Automated the CI/CD workflow and application
              deployment whenever code changes are pushed.
            </p>
          </div>

          <div class="card">
            <h3>☁️ AWS EC2</h3>
            <p>
              Hosted and deployed the containerized
              Node.js application on an AWS cloud server.
            </p>
          </div>

          <div class="card">
            <h3>📦 Docker Compose</h3>
            <p>
              Simplified application container management
              and deployment using Docker Compose.
            </p>
          </div>

        </div>

        <h2 class="section-title" style="margin-top:50px;">
          Technology Stack
        </h2>

        <div class="tech">
          <span>Node.js</span>
          <span>Express.js</span>
          <span>Docker</span>
          <span>Docker Compose</span>
          <span>Git</span>
          <span>GitHub</span>
          <span>GitHub Actions</span>
          <span>AWS EC2</span>
          <span>Linux</span>
          <span>CI/CD</span>
        </div>

        <div class="deployment">
          <h2>✓ Deployment Successful</h2>

          <p>
            Your Node.js application is running successfully
            on AWS EC2 using Docker.
          </p>

          <p style="margin-top:10px;color:#a7f3d0;">
            Automated deployment powered by GitHub Actions.
          </p>
        </div>

      </main>

      <footer>
        <p>Built with ❤️ by Amit Jaiswar</p>
        <p>Cloud Computing | Docker | CI/CD | AWS</p>
      </footer>

    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server is up and running on PORT ${PORT}`);
});
