import "reflect-metadata";
import { DataSource } from "typeorm";
import dotenv from "dotenv";
import User from "../entities/User.js";
import Result from "../entities/Result.js";

dotenv.config();

const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USERNAME || "postgres",
  password: process.env.DB_PASSWORD || "1234",
  database: process.env.DB_NAME || "postgres",
  synchronize: false,
  logging: false,
  entities: [User, Result],
  migrations: ["src/migrations/*.js"],
  migrationsTableName: "migrations"
});

export default AppDataSource;