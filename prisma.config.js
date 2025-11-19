/** @type {import('@prisma/config').PrismaConfig} */
module.exports = {
  datasource: {
    directUrl: process.env.DATABASE_URL,  // your MySQL connection string
  },
};