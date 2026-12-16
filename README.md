# Campus Lost and Found Management System

A beginner-friendly static web application for reporting and managing lost and found items on a college campus.

## Features
- Add Lost and Found reports
- View, search and filter item records
- Edit and delete records
- Mark an item as Claimed or reopen it
- Browser Local Storage persistence

## Run locally
Open `index.html` in a browser, or use the VS Code Live Server extension.

## Run with Docker
```powershell
docker build -t campus-lost-found:latest .
docker run -d --name campus-lost-found-app -p 8085:80 campus-lost-found:latest
```
Open http://localhost:8085

## DevOps pipeline
The Jenkinsfile checks out the repository, builds the Docker image, replaces the running container and verifies the local web endpoint.

## Important limitation
Records are stored in each browser's Local Storage. They are not shared between different users or computers. This is a demonstration project, not a production lost-property service.
