pipeline {

    agent any

    stages {

        stage('Clone Repository') {
            steps {
                git 'git@github.com:VinayGowdaKT/blog-project.git'
            }
        }

        stage('Build Containers') {
            steps {
                sh 'docker compose build'
            }
        }

        stage('Stop Old Containers') {
            steps {
                sh 'docker compose down || true'
            }
        }

        stage('Deploy Containers') {
            steps {
                sh 'docker compose up -d'
            }
        }

    }
}
