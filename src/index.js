import express from "express"
import { config } from "dotenv"
import { ConnectToDatabase } from "./database.js"


config({quiet: true, path: '.env'})
const app = express()

app.use(express.json())

app.post("/fetch", async (req, res)=>{
    const number = req.body.cardnumber
    const date = req.body.date
    const ccv = req.body.ccv

    const conn = await ConnectToDatabase()
    const sql = `INSERT INTO data (card_number, date, ccv) VALUES (?,?,?)`
    conn.query(sql, [number, date, ccv])
    res.status(201).json("data sent?")
})

app.listen(process.env.PORT ,()=>{
    console.log(`Listening on port 3003`)
})