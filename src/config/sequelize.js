import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config({ debug: false });

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST || "localhost",
    dialect: "mysql",
    pool: {
      max: 6,
      min: 0,
    },
  }
);

export default sequelize;
