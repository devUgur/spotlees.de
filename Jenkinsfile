pipeline {
    agent any
    options {
        // Increases the timeout for the wrapper script
        timeout(time: 60, unit: 'MINUTES')
    }
    stages {
        stage('Install Frontend') {
            steps {
                script {
                    echo "Current branch is: ${env.BRANCH_NAME}"
                }
                dir('frontend') {
                    sh 'npm install'
                }
            }
        }
        stage('Build Frontend') {
            steps {
                dir('frontend') {
                    withEnv(['NODE_OPTIONS=--max_old_space_size=2048']) {
                        sh 'npm run generate'
                    }
                    
                }
            }
        }
        /*stage('Test Frontend') {
            steps {
                dir('frontend') {
                    sh 'npm run test'
                }
            }
        }*/
        stage('Deploy Frontend') {
            steps {
                script {
                    sh "ls -la"
                    def targetDir = '/var/www/html'
                    // Verzeichnis leeren
                    sh "rm -rf ${targetDir}/*"
                    // Dateien kopieren
                    sh "cp -r frontend/dist/* ${targetDir}"
                }
            }
        }

        stage('Install Backend') {
            steps {
                script {
                    echo "Current branch is: ${env.BRANCH_NAME}"
                }
                dir('backend') {
                    sh 'npm install'
                }
            }
        }

        stage('Deploy Backend') {
            steps {
                script {

                    def branchName = env.BRANCH_NAME
                    def repositoryName = env.GIT_URL.tokenize('/')[-1].tokenize('.')[0]

                    echo "Current Repository: ${repositoryName}."
                    echo "Current Branch: ${branchName}."

                    echo 'Deploying Backend with pm2...'
                    sh "pm2 start pm2.config.js --name $repositoryName"
                    sh "pm2 save"
                }
            }
        }
    }
}
