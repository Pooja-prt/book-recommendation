pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/Pooja-prt/book-recommendation.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                dir('book-recommendation') {
                    bat 'npm install'
                }
            }
        }

        stage('Build') {
            steps {
                dir('book-recommendation') {
                    bat 'npm run build'
                }
            }
        }
    }

    post {
        success {
            echo "✅ Book Recommendation React project built successfully!"
        }
        failure {
            echo "❌ Build failed!"
        }
    }
}
