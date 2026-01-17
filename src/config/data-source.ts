import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_NAME,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    synchronize: true,

    logging: true,
    entities: ["dist/entities/**/*.js"]
})