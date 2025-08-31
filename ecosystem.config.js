module.exports = {
  apps : [{
    name: 'wellness-assistant',
  script: 'npx motia dev --port 8989',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
      env: {
        NODE_ENV: 'development',
        PORT: 8989
    },
    output: './logs/out.log',
    error: './logs/error.log',
    log: './logs/combined.log'
  }]
};