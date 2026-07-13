# DevOps Docker NGINX Assignment

## Student Information

**Name:** Wilson Maharjan

---

# Project Overview

This project demonstrates the fundamentals of Docker, NGINX, Docker networking, and reverse proxy configuration. The assignment includes creating a static website, developing a Node.js application, containerizing the application using Docker, connecting containers through a custom Docker network, and configuring NGINX as a reverse proxy.

---

# Tools Used

* Ubuntu Linux
* Docker
* Docker Hub
* NGINX
* Node.js
* Express.js
* Visual Studio Code
* Git
* GitHub

---

# Project Folder Structure

```text
devops-docker-nginx-assignment-wilson/
│
├── app/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── Dockerfile
│
├── nginx/
│   └── nginx.conf
│
├── static-site/
│   ├── index.html
│   └── style.css
│
├── screenshots/
│   ├── docker-version.png
│   ├── hello-world.png
│   ├── nginx-browser.png
│   ├── static-site.png
│   ├── app-home.png
│   ├── health-route.png
│   ├── docker-build.png
│   ├── docker-network.png
│   └── reverse-proxy.png
│
└── README.md
```

---

# Docker Commands Used

## Install Docker

```bash
sudo apt update
sudo apt install docker.io -y
```

## Verify Docker

```bash
docker --version
docker run hello-world
```

## Pull NGINX

```bash
docker pull nginx
```

## Run NGINX

```bash
docker run -d --name my-nginx -p 8080:80 nginx
```

## Build Application Image

```bash
docker build -t my-app .
```

## Run Application

```bash
docker run -d --name my-app -p 5000:5000 my-app
```

## Create Docker Network

```bash
docker network create my-network
```

## Run Containers on Network

```bash
docker run -d --name my-app --network my-network my-app

docker run -d --name nginx-proxy --network my-network -p 8080:80 -v $(pwd)/nginx/nginx.conf:/etc/nginx/nginx.conf:ro nginx
```

---

# Steps to Run the Project

## Step 1

Clone the repository.

```bash
git clone https://github.com/YOUR_USERNAME/devops-docker-nginx-assignment-wilson.git
```

## Step 2

Go to the application directory.

```bash
cd devops-docker-nginx-assignment-wilson/app
```

## Step 3

Build the Docker image.

```bash
docker build -t my-app .
```

## Step 4

Create a Docker network.

```bash
docker network create my-network
```

## Step 5

Run the application container.

```bash
docker run -d --name my-app --network my-network my-app
```

## Step 6

Go back to the project directory.

```bash
cd ..
```

## Step 7

Run the NGINX reverse proxy.

```bash
docker run -d \
--name nginx-proxy \
--network my-network \
-p 8080:80 \
-v $(pwd)/nginx/nginx.conf:/etc/nginx/nginx.conf:ro \
nginx
```

## Step 8

Open the browser.

```
http://localhost:8080
```

---

# Screenshots

The **screenshots/** folder contains:

* Docker version
* Hello World container
* NGINX running
* Static website
* Node.js application
* Health route
* Docker image build
* Docker network
* Reverse proxy working

---

# Problems Faced and Solutions

### Problem 1

Container name already existed.

**Solution**

Removed the existing container using:

```bash
docker rm -f container-name
```

---

### Problem 2

Port 8080 was already in use.

**Solution**

Stopped the running container or used a different port.

---

### Problem 3

NGINX could not reach the application.

**Solution**

Connected both containers to the same Docker network and used the application container name in the NGINX configuration.

---

### Problem 4

Docker could not find the nginx.conf file.

**Solution**

Mounted the correct path:

```bash
-v $(pwd)/nginx/nginx.conf:/etc/nginx/nginx.conf:ro
```

---

### Problem 5

Express module was missing.

**Solution**

Installed dependencies using:

```bash
npm install
```

---

# Official Documentation Used

* Docker Documentation
* Docker CLI Documentation
* Docker Hub Official NGINX Image
* Docker Networking Documentation
* Dockerfile Reference
* Docker Bind Mount Documentation
* NGINX Documentation
* Express.js Documentation
* Node.js Documentation

---

# What I Learned

From this assignment, I learned how to install Docker, verify the installation, run containers, use Docker images, create Dockerfiles, build Docker images, publish container ports, create Docker networks, serve static websites with NGINX, configure NGINX as a reverse proxy, and connect multiple containers using Docker networking. I also gained experience troubleshooting common Docker and NGINX issues and organizing a complete DevOps project for version control using GitHub.
# devops-docker-nginx-assignment-wilson
# devops-docker-nginx-assignment-wilson
