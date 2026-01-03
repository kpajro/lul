import mysql from "mysql2/promise"
import { config } from "dotenv"
config({quiet: true, path: '.env'})

export async function ConnectToDatabase(){
    const pool = mysql.createPool({
        host: process.env.DB_HOSTNAME,
        user: process.env.DB_USERNAME,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_DATABASE,
    })
    return pool
}