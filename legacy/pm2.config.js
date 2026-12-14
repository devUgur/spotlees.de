module.exports = {
  apps: [
    {
      name: "spotlees.de",
      script: "./backend/main.js",
      //instances: "max",
      autorestart: true,
      watch: true,
      max_memory_restart: "1G",
      env: {
        NODE_ENV: "production",
        MONGO_URI: "mongodb://localhost:27017/spotlees",
        MAIL_ADRESS: "info@spotlees.de",
        MAIL_PASSWORD: "" // entfernt; früher im Klartext, das Passwort ist zu ändern
      },
    },
  ],
};
