module.exports = {
  apps: [
    {
      name: 'evolution-api',
      cwd: 'C:/projetos/EvolutionAPI/EvolutionAPI-app',
      script: 'C:/projetos/EvolutionAPI/EvolutionAPI-app/node_modules/.bin/tsx.cmd',
      args: './src/main.ts',
      interpreter: 'none',
      autorestart: true,
      watch: false,
      max_restarts: 10,
      env: {
        NODE_ENV: 'production'
      }
    }
  ]
};
