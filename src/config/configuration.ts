import * as process from 'node:process';

export default () => ({
  port: parseInt(process.env.PORT, 10) || 3000,
  database: {
    port: parseInt(process.env.DB_PORT, 10) || 3306,
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER,
    pass: process.env.DB_PASSWORD,
    name: process.env.DB_NAME,
  },
});
