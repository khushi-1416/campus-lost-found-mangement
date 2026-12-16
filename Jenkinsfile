
pipeline {
    agent any

    stages {

        stage('Checkout SCM') {
            steps {
                checkout scm
            }
        }

        stage('Check Docker') {
            steps {
                bat 'where docker'
                bat 'docker --version'
                bat 'docker ps'
            }
        }

        stage('Build Docker Image') {
            steps {
                bat 'docker build -t campus-lost-found:latest .'
            }
        }

        stage('Deploy Container') {
            steps {
                bat 'docker rm -f campus-lost-found-app 2>NUL & exit /b 0'

                bat 'docker run -d --name campus-lost-found-app -p 8085:80 campus-lost-found:latest'
            }
        }

        stage('Verify Deployment') {
            steps {
                bat '''
                powershell -NoProfile -Command "
                Start-Sleep -Seconds 5;
                try {
                    $r = Invoke-WebRequest -Uri http://localhost:8085 -UseBasicParsing;
                    if ($r.StatusCode -ne 200) { exit 1 }
                }
                catch { exit 1 }
                "
                '''
            }
        }
    }

    post {
        success {
            echo 'Campus Lost and Found application deployed successfully.'
        }

        failure {
            echo 'Pipeline failed. Check the stage logs for details.'
        }
    }
}
